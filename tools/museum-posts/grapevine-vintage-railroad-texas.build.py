# Grapevine Vintage Railroad (Grapevine, TX): A&M design (RULE ONE), no Rally ads (RULE ZERO), railroad photos with credit.
import re, json
W = '/home/claude/museum-work/grapevine-vintage-railroad-texas/'
SLUG = 'grapevine-vintage-railroad-texas'
PU = 'https://www.rallytakesthetrain.com/museums/' + SLUG
org = open(W + 'orig.html').read()
am = open(W + 'am.html').read()

def cut(s, a, b, inc=True):
    i = s.find(a); assert i >= 0, a
    j = s.find(b, i); assert j >= 0, b
    return s[i:j + (len(b) if inc else 0)]

GV = 'https://www.grapevinetexasusa.com'
TL = 'https://tickets.grapevineticketline.com/tickets/'
def ext(href, label, cls='amx-link'):
    return '<a class="%s" href="%s" target="_blank" rel="noopener">%s<span class="rtt-sr"> (opens in a new tab)</span></a>' % (cls, href, label)
def btn(href, label, go=True):
    return ext(href, label, 'amx-btn amx-btn--go' if go else 'amx-btn')
SV = 'https://assets.simpleviewinc.com/sv-grapevine/image/upload/c_limit,q_75,w_1200/v1/cms_resources/clients/'
def photo(path, w, h, alt, cap, credit='Grapevine Convention &amp; Visitors Bureau', full=True):
    src = SV + path if full else path
    return ('<figure class="amx-ph"><img src="%s" width="%d" height="%d" alt="%s" loading="lazy" decoding="async">'
            '<figcaption>%s <span>Photo: %s</span></figcaption></figure>') % (src, w, h, alt, cap, credit)
P_BOARD = 'grapevine/dsc08774_53376077223_o_a7714750-9b62-45e7-acfe-c9eb7a9e397c.jpg'
P_PUFFY = 'grapevine/Grapevine_Vintage_Railroad_Grapevine_TX_2__590e8c4f-160c-4f11-8940-06b30b2ed2cc.jpg'
P_FL9 = 'grapevine/StockyardsTrain_6b70c716-7659-4d34-93c1-a2920417139e.jpg'
P_VINNY = 'grapevine-redesign/_MG_2534_6f2b7f3d-b272-49b4-8af1-cc420bdbc0d6.jpg'
P_COACH = 'grapevine-redesign/K85_7384_KevinBrownPhoto_b3743c8d-8ec1-4c9e-82cb-000ab4202b0b.jpg'
P_KID = 'grapevine-redesign/_MG_2115_e9f91152-1cfd-4a00-8791-0b492391e33a.jpg'
P_MAIN = 'grapevine/dsc08203_edit_53376224429_o_715cea05-5488-485e-b02e-144c81eca9c1.jpg'
SV400 = 'https://assets.simpleviewinc.com/sv-grapevine/image/upload/c_limit,q_75,w_600/v1/cms_resources/clients/grapevine/'
P_FIRST = SV400 + 'First_Class_1861ea6e-0aac-4b81-9ff6-bbad904f7b50.jpg'
P_TOUR = SV400 + 'Touring_Class_65f4dfe2-77f6-4b2b-bdd1-f55a725f4e2b.jpg'

# ---------- pieces kept from the original page ----------
crumb = cut(org, '<nav class="rtt-mp-crumb"', '</nav>')
badges = cut(org, '<p class="rtt-mu-badges">', '</p>')
badges = badges.replace('Regular weekly excursions plus special event trains; check the online schedule', 'Weekend trains February to November, Santa trains to December 30')
passrow = cut(org, '<p class="rtt-mp-row">', '</p>\n</div>', inc=False) + '</p>'
assert 'rtt-mu-pass' in passrow and len(re.findall(r'<p[ >]', passrow)) == 1
acts = cut(org, '<div class="rtt-mp-acts">', 'Call</a></div>').replace('>Museum website<', '>Railroad website<')
acts = acts.replace('636%20S.%20Main%20St.', '705%20S.%20Main%20St.')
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
# RULE ZERO: drop the flip book / Rally rules carried in the repair css
rep_css = re.sub(r'[^{}]*(rtt-s1|rtt-mp-rally|look-inside|rtt-book)[^{}]*\{[^{}]*\}', '', rep_css)

old_intro = re.search(r'<h2 id="nearby">More trains around Grapevine</h2><p>.*?</p>', near, re.S).group(0)
near = near.replace(old_intro,
 '<h2 id="nearby">Rail stops around Grapevine and Fort Worth</h2><p>Two of the closest listings are really this same railroad: the '
 '<a href="/museums/cotton-belt-railroad-historic-district-grapevine-texas">Cotton Belt Railroad Historic District</a> is the depot block you board from, and the '
 '<a href="/museums/stockyards-trinity-river-excursion-fort-worth-texas">Stockyards Trinity River train</a> is the Grapevine Vintage Railroad&rsquo;s own 45-minute run out of Fort Worth. '
 'For a different collection, the <a href="/museums/museum-of-the-american-railroad-frisco-texas">Museum of the American Railroad</a> in Frisco, the partner behind Grapevine&rsquo;s Day Out With Thomas, is about 20 miles northeast. '
 'Our <a href="/museums/train-museums-texas">Texas train museums and rides</a> list has the rest of the state.</p>', 1)
assert '/museums/museum-of-the-american-railroad-frisco-texas' in org, 'check MAR slug'

# ---------- top ----------
top = ('<div class="rtt-post rtt-mu-page rtt-mp rtt-mp-top" id="rtt-mp-%s" data-slug="%s" data-st="TX">\n' % (SLUG, SLUG) + crumb +
 '<p class="rtt-post__meta"><span>Grapevine, Texas &middot; Updated December 8, 2026 &middot; 14 min read</span></p>'
 '<p class="rtt-post__lede">The City of Grapevine owns and runs this railroad itself, and from Thanksgiving to December 30 its 1920s coaches leave the 1888 Cotton Belt depot on Main Street as Santa&rsquo;s North Pole Express, about 45 minutes of carols, cookies and a visit from Santa.</p>'
 + badges + passrow + '</div>\n')

toc = ('<nav class="rtt-post__toc" aria-label="On this page"><p>On this page</p><ol>'
 '<li><a href="#xmas">Pajamas, cookies and Santa on the Cotton Belt</a></li>'
 '<li><a href="#story">A cotton line, a city and a ten-wheeler</a></li>'
 '<li><a href="#roster">Four engines, six coaches</a></li>'
 '<li><a href="#line">From Main Street to the cattle drive</a></li>'
 '<li><a href="#rides">Weekend trains, February to November</a></li>'
 '<li><a href="#year">Grapevine&rsquo;s railroad year and ticket alerts</a></li>'
 '<li><a href="#kids">Which Grapevine train for which child</a></li>'
 '<li><a href="#before">Parking, check-in and the fine print</a></li>'
 '<li><a href="#nearby">Rail stops nearby</a></li><li><a href="#faq">Questions riders ask</a></li></ol></nav>')

# ---------- 1. Christmas ----------
NPE_TL = TL + 'gvrr-santas-north-pole-express-2026'
board = ('<ul class="amx-cal gvx-board" role="list" aria-label="Santa&rsquo;s North Pole Express 2026 departures and booking state on December 8, 2026">'
 '<li><b>Nov 27 to Dec 2</b><span>Seven trains a day: 10 and 11:30 am, 1, 2:30, 5, 6:30 and 8 pm. Already run.</span></li>'
 '<li><b>Thu Dec 3</b><span>The one day the train works out of Fort Worth: five trips from Stockyards Station, 1:30 to 7:30 pm.</span></li>'
 '<li><b>Wed Dec 9</b><span>The only date the ticket calendar still offered on December 8: the 10 am and 1 pm trains.</span></li>'
 '<li><b>Dec 10 to 23</b><span>Seven a day again, except Thursdays December 10 and 17, which stop after a 4 pm train. Not bookable online when we checked.</span></li>'
 '<li><b>Dec 24 and 25</b><span>No trains.</span></li>'
 '<li><b>Sat Dec 26</b><span>A late start: 2, 3:30, 5, 6:30 and 8 pm. Not bookable online when we checked.</span></li>'
 '<li><b>Dec 27 to 30</b><span>The last four days, seven trains each, and the same full show after Christmas. Not bookable online when we checked.</span></li></ul>')

xmas = ('<section class="rtt-mp-sec amx amx-trips amx-xmas" id="xmas" aria-labelledby="gvx-xmas-h"><h2 id="gvx-xmas-h">Pajamas, cookies and Santa on the Cotton Belt</h2>'
 '<p>Grapevine bills itself as the Christmas Capital of Texas, with more than 1,400 events over the season, and the railroad&rsquo;s holiday train is the one families plan around. '
 'Before boarding, children meet Mrs. Claus and sing along on the platform; once the decorated coaches are rolling, Santa&rsquo;s elves Holly and Frosty lead the carols and Santa himself works down the aisle. '
 'Every child gets a silver &ldquo;We Believe&rdquo; bell, Mrs. Claus&rsquo; homemade chocolate chip cookie and Frosty Chocolate Snow Milk in a mug you take home. Kids are encouraged to come in their pajamas.</p>'
 '<ol class="amx-list" role="list">'
 '<li class="amx-trip amx-trip--xmas"><div class="amx-trip__n"><b>45</b><span>minutes on the train</span></div><div class="amx-trip__b"><h3>Santa&rsquo;s North Pole Express</h3>'
 '<p class="amx-trip__k">November 27 to December 30, 2026, up to seven departures a day from the Cotton Belt depot, 705 S. Main St. The Historic Cotton Belt District around it turns into the Grapevine Christmas Market for the season.</p>'
 '<p class="amx-trip__fare">Sold by the bench, two people to a bench: $90, $96 or $100 a bench depending on the day and time, which works out to $45 to $50 a person. Everyone 2 and older needs a seat; a lap rider ticket for a child under 2 is $6. A 3% service fee is added at checkout.</p>'
 '<p>The ticket also covers one 4x6 photo with Santa per family, taken before or after your ride at the Christmas Market General Store. You pick your own bench when you buy, up to ten benches an order, and benches can be turned to face each other, so a family of three buys two benches and spreads out. '
 'Tickets are sold only online through Grapevine TicketLine; wheelchair and other accessible seating is booked by phone at (817) 410-3557.</p>'
 '<div class="amx-trip__act">' + btn(NPE_TL, 'Check for open benches') +
 '<a class="amx-link" href="/christmas-train-rides/texas/santas-north-pole-express-grapevine">Our North Pole Express ride page</a>'
 '<a class="amx-link" href="/christmas-events/santas-north-pole-express-grapevine-tx">Event listing</a></div></div></li>'
 '<li class="amx-trip amx-trip--xmas"><div class="amx-trip__n"><b>3</b><span>grown-up evenings</span></div><div class="amx-trip__b"><h3>Christmas Wine Train</h3>'
 '<p class="amx-trip__k">The grown-ups&rsquo; version, on November 20 and December 10 and 17 this year.</p>'
 '<p>All three were at capacity when we checked. The railroad points people to the rest of the Christmas Capital calendar instead, and wine trains come back on February 12 and 13 as the Sweetheart Wine Train.</p>'
 '<div class="amx-trip__act">' + ext(GV + '/gvrr/special-events/', 'Special event trains') + '</div></div></li></ol>'
 '<h3 class="amx-h3">The 2026 season at a glance</h3>' + board +
 photo(P_BOARD, 1200, 800, 'Families line up under a green Boarding sign at the Grapevine depot, with a nutcracker figure and coach numbers on red banners', 'Boarding for the North Pole Express, coach numbers posted on the banners.') +
 '<aside class="amx amx-dm" aria-label="If the benches are gone"><div class="rtt-mp-dm"><p class="rtt-mu-k">If the benches are gone</p><ol class="rtt-mp-dm__list" role="list">'
 '<li><b>Watch the calendar</b><span>Benches freed up by changed plans can reappear on TicketLine; the calendar only lights up dates with seats.</span></li>'
 '<li><b>Skip the resellers</b><span>The city warns that tickets sold on Facebook Marketplace and other unofficial sites may be invalid, and the city takes no responsibility for them.</span></li>'
 '<li><b>Other Texas Santa trains</b><span>Our <a href="/blog/christmas-train-ride-texas">Texas Christmas train guide</a> lists every holiday ride in the state with dates.</span></li>'
 '<li><b>Plan for 2027</b><span>2026 sales opened October 1 at 10 am. Leave your email under the railroad year below and we will tell you when 2027 opens.</span></li></ol></div></aside>'
 '<p class="amx-note">Dates, times, inclusions and bench prices from the railroad&rsquo;s North Pole Express pages and its TicketLine listing, checked December 8, 2026. Booking state is what the TicketLine calendar showed that afternoon; it changes as people return seats. Times listed are boarding times.</p></section>')

# ---------- 2. History ----------
def roster(rows):
    return '<dl class="amx-roster">' + ''.join('<div><dt><b>%s</b><span>%s</span></dt><dd>%s</dd></div>' % r for r in rows) + '</dl>'

story = ('<section class="rtt-mp-sec amx" id="story" aria-labelledby="gvx-story-h"><h2 id="gvx-story-h">A cotton line, a city and a ten-wheeler</h2>'
 '<p>The track through Grapevine came with the Cotton Belt Route in the late 1800s, and the town&rsquo;s wooden depot went up in 1888. Farmers loaded cotton, produce and livestock there for markets across Texas and beyond, and Grapevine became a regular passenger stop too. Highways and cars emptied the passenger trains, but the line kept carrying freight, and it still does: today the excursion train shares the rails with freight trains, Amtrak and Trinity Metro&rsquo;s TEXRail commuter line.</p>'
 '<p>What makes Grapevine different is who runs the train. Few heritage railroads belong to a city, but this one is owned and operated by the City of Grapevine, sold through the same TicketLine as the town&rsquo;s festivals and run alongside its Convention &amp; Visitors Bureau. The pieces came together in the early 1990s: four 1925 day coaches bought from the Strasburg Rail Road in Pennsylvania arrived in January 1992, two 1927 Wabash coaches from a Missouri museum followed in September 1993, and the steam engine everyone in town calls Puffy made her first trip to Grapevine that same year. In 1996 regular service began between Grapevine and Fort Worth.</p>'
 '<p>Puffy, Engine 2248, has the best story on the property. Cooke Locomotive Works of Paterson, New Jersey, built her in 1896 as an oil-fired 4-6-0 ten-wheeler for the Southern Pacific, and she spent about 70 years in California, at one point pulling a train carrying President William Howard Taft. In the 1930s and 1940s the SP turned her into a fire train for forest, snow shed and tunnel fires, then a ceremonial engine. She sat in a private collection where Walt Disney had his eye on her for a railroad project that never happened, helped launch the Texas State Railroad excursions in 1976, and pulled the Fort Worth &amp; Western&rsquo;s Tarantula steam train before Grapevine bought her in July 2000. She is out of service for restoration now, so the weekend trains are pulled by diesels.</p>'
 + roster([
  ('Late 1800s', 'Cotton Belt Route', 'Track arrives in Grapevine; farmers ship cotton, produce and livestock.'),
  ('1888', 'The depot', 'The Cotton Belt depot on Main Street is built. Trains still board beside it.'),
  ('1896', 'Engine 2248', 'Cooke Locomotive Works builds Puffy for the Southern Pacific.'),
  ('1976', 'Texas State Railroad', 'Puffy helps open the state railroad&rsquo;s excursion service.'),
  ('January 1992', 'The day coaches', 'Four 1925 coaches arrive from the Strasburg Rail Road.'),
  ('1993', 'Puffy and the Wabash cars', 'Puffy&rsquo;s first trip to Grapevine; the two 1927 open-window coaches enter service in September.'),
  ('1996', 'Grapevine to Fort Worth', 'Regular service begins between Grapevine and the Stockyards.'),
  ('July 2000 and 2003', 'Engines bought', 'Grapevine buys Puffy in 2000 and the GP7 Vinny in July 2003.'),
  ('2020', 'Touring coach', 'The touring coach gets air conditioning.'),
 ]) + photo(P_PUFFY, 1200, 752, 'A black steam locomotive with a tall stack blows white steam beside the track in front of a red coach', 'Engine 2248, Puffy, built in 1896, before her current restoration.') + '</section>'
 '<aside class="rtt-mp-unique amx-only" aria-labelledby="only-here"><p class="rtt-mp-unique__k">Only here</p><h2 id="only-here">A train the town owns</h2><p>Most excursion lines are run by nonprofits or private companies. In Grapevine the city itself owns the railroad, which is why its Santa train is woven into the Christmas Capital of Texas season and why one phone number answers for the train, the visitor center and the parking lots.</p></aside>')

roster_sec = ('<section class="rtt-mp-sec amx amx-cars" id="roster" aria-labelledby="gvx-ros-h"><h2 id="gvx-ros-h">Four engines, six coaches</h2>'
 '<p>The railroad owns four locomotives and six passenger cars, enough for a train of up to 396 riders. Which engine leads your train depends on the day; the railroad notes that equipment can change without notice.</p>'
 + roster([
  ('2199', 'Vinny', 'A GP7 built by General Motors&rsquo; Electro-Motive Division in 1953, first run by the Santa Fe and bought from the Great Western Railway of Colorado in 2003. Its 16-cylinder EMD 567B makes 2,000 horsepower. GP7s were among the first road diesels built as hood units, cheaper to keep up and easier to see out of. Vinny pulls the regular weekly trains and the charters.'),
  ('2014 and 2016', 'The FL9s', 'Built by EMD in 1957 for the New Haven (2014 was New Haven 2041) and later run by Penn Central, Amtrak, Conrail, ConnDOT and Metro-North. Only 60 were made; the railroad says four still operate, and both of Grapevine&rsquo;s keep their third-rail shoes. Rebuilt at Norfolk Southern&rsquo;s Juniata shop in Altoona in May 2003.'),
  ('2248', 'Puffy', 'The 1896 Cooke ten-wheeler, construction number 2341: 63-inch drivers, 180 pounds of boiler pressure, 142,350 pounds empty. Under restoration.'),
  ('1925', 'Four day coaches', 'From the Strasburg Rail Road, redone to look about 1908 inside: plush upholstery, polished wood, brass, art glass clerestory windows and shades. Up to 70 riders each on walkover seats, with air conditioning, ceiling fans and a restroom. Sold as First Class.'),
  ('1808 and 1818', 'Two Wabash coaches', 'Built in 1927 by American Car &amp; Foundry for the Wabash Railroad and bought from the Smoky Hill Railway Museum in Missouri. Arched side openings with wrought iron railings, padded benches and a bar in each. The touring coach is air conditioned; the economy coach stays open-air in summer and gets windows and heat in winter.'),
 ]) +
 '<div class="gvx-pair">' + photo(P_FIRST, 600, 400, 'Rows of red upholstered seats down a First Class coach hung with garland and Christmas stockings', 'A First Class day coach dressed for Christmas.', full=False)
 + photo(P_TOUR, 600, 400, 'Wooden benches in an open-sided touring coach decorated with wreaths and a Christmas tree', 'The touring coach in its holiday trim.', full=False) + '</div>'
 + photo(P_VINNY, 1200, 800, 'A crew member waves from the cab of maroon and cream diesel locomotive 2199', 'Vinny, the 1953 GP7 that pulls most weekend trains.') + '</section>')

line = ('<section class="rtt-mp-sec amx" id="line" aria-labelledby="gvx-line-h"><h2 id="gvx-line-h">From Main Street to the cattle drive</h2>'
 '<p>All the regular trips use the old Cotton Belt line between Grapevine and the Fort Worth Stockyards, a National Historic District of shops, restaurants and Western entertainment, passing through six Tarrant County cities on the way. The long trip runs end to end; the two short ones each use one end of it.</p>'
 '<figure class="amx-prof gvx-line" aria-labelledby="gvx-line-c"><svg viewBox="0 0 440 420" role="img" aria-labelledby="gvx-line-t gvx-line-d"><title id="gvx-line-t">The Grapevine Vintage Railroad line and its three trips</title>'
 '<desc id="gvx-line-d">A sketch of the line from the Cotton Belt depot in Grapevine southwest to Stockyards Station in Fort Worth. The Bear Creek Short Line runs from Grapevine west toward North Richland Hills and reverses. The Cotton Belt Route runs the whole way to the Stockyards. The Trinity River trip starts at the Stockyards, crosses the Trinity River to Trinity Park and reverses.</desc>'
 '<path d="M360 40 C 330 120 250 150 210 210 S 120 300 90 330 L 70 390" fill="none" stroke="#231c19" stroke-width="3"/>'
 '<path d="M360 40 C 340 92 310 118 276 146" fill="none" stroke="#b8862a" stroke-width="9" stroke-linecap="round"/>'
 '<path d="M90 330 L 70 390" fill="none" stroke="#1f3326" stroke-width="9" stroke-linecap="round"/>'
 '<g class="amx-svg-dot"><circle cx="360" cy="40" r="9"/><circle cx="276" cy="146" r="5"/><circle cx="90" cy="330" r="9"/><circle cx="70" cy="390" r="5"/></g>'
 '<g class="amx-svg-l"><text x="342" y="36" text-anchor="end">Grapevine, 705 S. Main St.</text><text x="336" y="58" text-anchor="end" style="font-size:13px">1888 Cotton Belt depot</text>'
 '<text x="256" y="134" text-anchor="end">Bear Creek turnback</text><text x="250" y="156" text-anchor="end" style="font-size:13px">toward North Richland Hills</text>'
 '<text x="215" y="250" style="font-size:13px">Cotton Belt Route,</text><text x="215" y="268" style="font-size:13px">about 90 minutes each way</text>'
 '<text x="110" y="326">Stockyards Station</text><text x="110" y="346" style="font-size:13px">140 E. Exchange Ave., Fort Worth</text>'
 '<text x="92" y="394" style="font-size:13px">Trinity River, Trinity Park</text></g></svg>'
 '<figcaption id="gvx-line-c">Not to scale. Gold: the Bear Creek Short Line from Grapevine. Black: the full Cotton Belt Route. Green: the Trinity River trip from Fort Worth.</figcaption></figure>'
 + photo(P_FL9, 1200, 900, 'The cream and maroon nose of FL9 locomotive 2016 under the shed roof at Stockyards Station', 'FL9 No. 2016 waits at Stockyards Station in Fort Worth.') +
 '<aside class="amx amx-dm" aria-label="Worth watching for"><div class="rtt-mp-dm"><p class="rtt-mu-k">Worth watching for</p><ol class="rtt-mp-dm__list" role="list">'
 '<li><b>The cattle drive</b><span>The Fort Worth Herd walks Exchange Avenue every day at 4 pm, weather permitting, and the return train boards right after it.</span></li>'
 '<li><b>The Trinity River</b><span>The short Fort Worth trip crosses the West Fork, passing Montgomery Plaza and the Will Rogers Memorial Arena and its tower.</span></li>'
 '<li><b>Other trains</b><span>The line is shared, so you may wait in a siding while a freight or a TEXRail train goes by.</span></li>'
 '<li><b>The Puffy mural</b><span>A larger-than-life mural of the 1896 engine at Peace Plaza is a favorite photo stop.</span></li></ol></div></aside></section>')

# ---------- 3. Booking ----------
rides = ('<section class="rtt-mp-sec amx amx-trips" id="rides" aria-labelledby="gvx-rides-h"><h2 id="gvx-rides-h">Weekend trains, February to November</h2>'
 '<p>After the Santa season the coaches rest for inspections in January and early February. From mid-February to mid-November the train runs most Saturdays and Sundays, adds Fridays in summer, and runs on most big holidays. Every regular trip has live entertainment on board, and the shows change through the season.</p>'
 '<ol class="amx-list" role="list">'
 '<li class="amx-trip"><div class="amx-trip__n"><b>2</b><span>hours in the Stockyards</span></div><div class="amx-trip__b"><h3>Cotton Belt Route</h3>'
 '<p class="amx-trip__k">Grapevine to the Fort Worth Stockyards and back. Check in 11:30 am to 12:30 pm, leave about 12:40, reach the Stockyards around 2:30, explore for about two hours, catch the 4 pm cattle drive, board at 4:35 and roll at 4:45, back in Grapevine near 7:15 pm.</p>'
 '<p class="amx-trip__fare">Touring Class $22, First Class $26, all ages. Ambassador Class $72 for a bench of two at a four-person table, with popcorn, snacks, sodas and card and board games on both legs. You choose your coach and seats when you buy.</p>'
 '<div class="amx-trip__act">' + btn(TL + 'cotton-belt-route-gvrr-2027', 'Cotton Belt Route tickets') + ext(GV + '/gvrr/schedule-and-pricing/cotton-belt-route/', 'Trip details') + '</div></div></li>'
 '<li class="amx-trip"><div class="amx-trip__n"><b>90</b><span>minutes, no stop</span></div><div class="amx-trip__b"><h3>Grapevine Bear Creek Short Line</h3>'
 '<p class="amx-trip__k">Saturday mornings: board 10:20, doors close 10:35, leave 10:40, back at the depot about 12:10. The train runs west on the Cotton Belt toward North Richland Hills, pauses, and reverses home.</p>'
 '<p class="amx-trip__fare">Touring Class $12, First Class $14, all ages. Nobody gets off on the way, and it does not go to the Stockyards. It used to be called the Tahwahkarro Creek excursion.</p>'
 '<div class="amx-trip__act">' + btn(TL + 'bear-creek-excursion-2027', 'Bear Creek tickets', False) + '</div></div></li>'
 '<li class="amx-trip"><div class="amx-trip__n"><b>45</b><span>minutes from Fort Worth</span></div><div class="amx-trip__b"><h3>Stockyards Trinity River Excursion</h3>'
 '<p class="amx-trip__k">Starts and ends at Stockyards Station, 140 E. Exchange Ave. in Fort Worth, not in Grapevine. Boarding 2:45, departure 3 pm, back about 3:45, in time for the cattle drive.</p>'
 '<p class="amx-trip__fare">Touring $12, First Class $14, Ambassador $20 a seat at a table for four, all ages. Because of heavy freight traffic it runs day to day and can be cancelled, so check before you drive over.</p>'
 '<div class="amx-trip__act">' + btn(TL + 'stockyards-trinity-river-excursion-2027', 'Trinity River tickets', False) + '</div></div></li>'
 '<li class="amx-trip"><div class="amx-trip__n"><b>3</b><span>hours, three parts</span></div><div class="amx-trip__b"><h3>Planes &amp; Trains Guided Tour</h3>'
 '<p class="amx-trip__k">Most Saturdays, $22 a ticket, starting at the visitor center in Grapevine Main Station.</p>'
 '<p>A guide takes you up the 150-foot Observation Tower to watch DFW Airport traffic, past the Puffy mural and through the 1888 depot, onto a train excursion, and then by visitor shuttle to the 9/11 Flight Crew Memorial and Founders&rsquo; Plaza beside the runways. Children under 1 ride free on a lap.</p>'
 '<div class="amx-trip__act">' + btn(TL + 'planes-trains-guided-tour-2027', 'Tour tickets', False) + '</div></div></li></ol>'
 '<div class="amx-tbl" role="region" aria-label="Regular trip fares by class" tabindex="0"><table><thead><tr><th scope="col">Class</th><th scope="col">Cotton Belt</th><th scope="col">Bear Creek</th><th scope="col">Trinity River</th><th scope="col">What you sit in</th></tr></thead><tbody>'
 '<tr><th scope="row">Touring</th><td>$22</td><td>$12</td><td>$12</td><td>A 1927 Wabash coach with padded leather benches and floor-to-ceiling openings; benches 41 inches wide.</td></tr>'
 '<tr><th scope="row">First</th><td>$26</td><td>$14</td><td>$14</td><td>A 1925 day coach with Victorian upholstered benches, 36 inches wide, climate controlled.</td></tr>'
 '<tr><th scope="row">Ambassador</th><td>$72</td><td>None</td><td>$20</td><td>Table seating for four in a First Class coach; Cotton Belt price is per bench of two and includes snacks and sodas.</td></tr>'
 '</tbody></table></div>'
 '<p class="amx-note">Fares and times from the railroad&rsquo;s schedule and trip pages, checked December 8, 2026; the 2027 ticket links are live. Children under 4 ride free on a lap on these trips. Online sales close at 8:30 am on the day of the trip; after that try the depot booth or call (817) 410-3185. Groups of 12 or more get a group rate, and the Cotton Belt Route has a military discount, both booked at (817) 410-3149.</p>'
 + photo(P_COACH, 1200, 800, 'A conductor in a cap talks with riders in red patterned seats inside a vintage coach', 'Inside a 1925 day coach on a weekend trip.', 'Kevin Brown for the Grapevine Convention &amp; Visitors Bureau') + '</section>')

year = ('<section class="rtt-mp-sec amx amx-year" id="year" aria-labelledby="gvx-yr-h"><h2 id="gvx-yr-h">Grapevine&rsquo;s railroad year</h2>'
 '<ul class="amx-cal" role="list">'
 '<li><b>Jan</b><span>A short break for annual inspections and maintenance.</span></li>'
 '<li><b>Feb</b><span>Sweetheart Wine Train February 12 and 13, season opener February 19 to 21.</span></li>'
 '<li><b>Mar</b><span>Weekend trains resume; Spring Break trains March 11 to 13 and 18 to 20; Easter Bunny Express March 27 and 28.</span></li>'
 '<li><b>Apr and May</b><span>Jazz Wine Trains April 9, 16 and 23; Mother&rsquo;s Day trains; Memorial Day train May 31.</span></li>'
 '<li><b>Summer</b><span>Fridays join the weekends June 5 to August 14; Father&rsquo;s Day trains, July 4 and the Disco Wine Train July 16.</span></li>'
 '<li><b>Sep</b><span>Harvest Wine Train September 3, Labor Day train September 6, Oktoberfest Craft Brew Train September 24.</span></li>'
 '<li><b>Oct</b><span>Day Out With Thomas, usually two weekends, with the Museum of the American Railroad; Witches&rsquo; Brew Train October 29; Trick &rsquo;R Treat Trains October 30 and 31.</span></li>'
 '<li><b>Nov and Dec</b><span>Santa&rsquo;s North Pole Express from the day after Thanksgiving to December 30.</span></li></ul>'
 '<p class="amx-note">2027 dates as the railroad&rsquo;s special events page listed them on December 8, 2026. December is closed to private charters because of the Santa trains.</p>'
 '<form class="amx-alert" id="ticket-alerts" novalidate aria-labelledby="gvx-al-h"><h3 id="gvx-al-h">Get a note when Grapevine opens booking</h3><p>Choose what you are waiting for. One short email when tickets go on sale, nothing else.</p>'
 '<fieldset><legend class="rtt-sr">Trains to hear about</legend>'
 '<label><input type="checkbox" name="s" value="npe-2027" checked><span>North Pole Express 2027</span></label>'
 '<label><input type="checkbox" name="s" value="thomas-2027"><span>Day Out With Thomas 2027</span></label>'
 '<label><input type="checkbox" name="s" value="easter-2027"><span>Easter Bunny Express</span></label>'
 '<label><input type="checkbox" name="s" value="wine-2027"><span>Wine trains (adults)</span></label></fieldset>'
 '<div class="amx-alert__row"><label class="rtt-sr" for="amx-email">Your email</label><input id="amx-email" type="email" autocomplete="email" inputmode="email" placeholder="you@example.com" required><button type="submit" class="amx-btn amx-btn--go"><span>Notify me</span></button></div>'
 '<p class="amx-alert__err" role="alert"></p><p class="amx-alert__fine">This list belongs to Rally Takes the Train, not the City of Grapevine. We never share it, and every email has an unsubscribe link. <a href="/privacy">Privacy policy</a></p><p class="amx-alert__ok" role="status" hidden></p></form></section>')
NAMES = {'npe-2027': 'North Pole Express 2027', 'thomas-2027': 'Day Out With Thomas 2027', 'easter-2027': 'Easter Bunny Express', 'wine-2027': 'Wine trains (adults)'}

# ---------- 4. kids, before ----------
kids = ('<section class="rtt-mp-sec amx" id="kids" aria-labelledby="gvx-kids-h"><h2 id="gvx-kids-h">Which Grapevine train for which child</h2>'
 '<p>The railroad&rsquo;s own advice for babies and small children is the short trips: the Bear Creek Short Line from Grapevine or the Trinity River run from Fort Worth. The Cotton Belt Route is a full afternoon and evening, about seven hours door to door with the Stockyards stop.</p>'
 '<ul class="amx-age" role="list">'
 '<li><b>Under 2</b><span>North Pole Express: a $6 lap rider ticket. Strollers, infant car seats and carriers cannot come aboard, so use the free stroller valet.</span></li>'
 '<li><b>2 to 3</b><span>Santa&rsquo;s train needs a full seat from age 2; regular trips are free on a lap until the 4th birthday. A morning Santa train or the Saturday Bear Creek ride fits around naps.</span></li>'
 '<li><b>4 to 7</b><span>Bear Creek or Trinity River, plus the Easter Bunny Express in spring and Day Out With Thomas in October.</span></li>'
 '<li><b>8 and up</b><span>Ready for the Cotton Belt Route: two hours of cowboys, cattle and the 4 pm herd, then the evening ride home.</span></li></ul>'
 '<p>Children under 18 must ride with a parent or legal guardian on every Grapevine Vintage Railroad trip. Coaches are heated in winter, but North Pole Express boarding happens outdoors, so bring coats over the pajamas.</p>'
 + photo(P_KID, 1200, 800, 'A small boy presses his hand to a coach window and smiles, with a girl in a yellow dress behind him', 'Window seat in a day coach.') + '</section>')

panel = ('<div class="rtt-mp-panel amx-glance"><div class="rtt-route-facts rtt-mp-glance"><p class="rtt-route-facts__k">Grapevine Vintage Railroad at a glance</p><dl>'
 '<dt>Season</dt><dd>Mid-February to mid-November on weekends (Fridays too in summer), then Santa trains November 27 to December 30</dd>'
 '<dt>Ticket office</dt><dd>Inside the Cotton Belt depot: Saturday 9 am to 2 pm, Sunday 11 am to 2 pm, Friday 11 am to 2 pm late May to mid-August; closed Monday to Thursday</dd>'
 '<dt>Fort Worth office</dt><dd>Stockyards Station, Saturday and Sunday 1 to 4 pm (Fridays in summer); (817) 625-9715</dd>'
 '<dt>Christmas</dt><dd>Santa&rsquo;s North Pole Express, about 45 minutes, $90 to $100 a two-person bench</dd>'
 '<dt>Regular fares</dt><dd>$12 to $26 a seat; Ambassador tables cost more</dd>'
 '<dt>Owner</dt><dd>City of Grapevine</dd>'
 '<dt>Accessibility</dt><dd>Accessible seating on the North Pole Express by phone; ADA parking at the Main Street garage and visitor center lot</dd></dl>'
 '<p class="rtt-mp-checked">Hours, fares and policies as the railroad posts them, checked December 8, 2026. Confirm before you go.</p>'
 '<ul class="rtt-mp-hl" role="list"><li>Owned by the City of Grapevine</li><li>1888 Cotton Belt depot</li><li>1925 and 1927 coaches</li><li>1896 steam engine Puffy</li><li>Runs to the Fort Worth Stockyards</li><li>Santa&rsquo;s North Pole Express</li></ul></div>'
 '<div class="rtt-mp-contact" id="contact"><p class="rtt-mu-k">Contact and directions</p><ul class="rtt-mp-contact__list">'
 '<li><span>Depot</span><a href="https://www.google.com/maps/search/?api=1&amp;query=Grapevine%20Vintage%20Railroad%2C%20705%20S.%20Main%20St.%2C%20Grapevine%2C%20TX%2076051" target="_blank" rel="noopener">705 S. Main St., Grapevine, TX 76051<span class="rtt-sr">(opens in a new tab)</span></a></li>'
 '<li><span>Train tickets</span><a href="tel:+18174103185">(817) 410-3185</a></li>'
 '<li><span>Groups</span><a href="tel:+18174103149">(817) 410-3149</a></li>'
 '<li><span>Visitor center</span><a href="tel:+18174103557">(817) 410-3557</a></li>'
 '<li><span>Website</span><a href="https://www.grapevinetexasusa.com/gvrr/" target="_blank" rel="noopener">grapevinetexasusa.com/gvrr<span class="rtt-sr">(opens in a new tab)</span></a></li></ul>'
 + acts + '</div></div>')

before = ('<section class="rtt-mp-sec amx" id="before" aria-labelledby="gvx-bf-h"><h2 id="gvx-bf-h">Parking, check-in and the fine print</h2>'
 '<p>The depot is on the east side of Main Street just north of Dallas Road; from State Highway 114 or 121, take the Main Street exit and head north. Older listings give 636 S. Main St., which is the visitor center lot next door, and some directories say 709; the railroad&rsquo;s own pages now use 705 S. Main St.</p>'
 '<ul class="amx-dos" role="list">'
 '<li><b>Free parking most of the year</b> at the depot, behind the visitor center at 636 S. Main, at 702 S. Main (the old Master Made Feed lot), at 410 W. Dallas Rd. by the Lone Star Hi-Railers and at 307 W. Dallas Rd. The Grapevine Main garage at 255 E. Dallas Rd. is free for 90 minutes, then $1 an hour.</li>'
 '<li><b>At Christmas it changes.</b> There is no parking at the depot or the feed store lot, Main Street closes to cars Friday to Sunday, and the garage costs $15 during special events. Use 307 or 410 W. Dallas Rd., the free shuttle from the Convention Center and library at 1201 S. Main, or ride TEXRail to Grapevine/Main Street.</li>'
 '<li><b>Check in, then board.</b> Regular trips board 20 minutes ahead and sell their last tickets 10 minutes before departure. For the North Pole Express, check in at least 30 minutes ahead; the city suggests arriving 90 minutes early on weekends and an hour on weekdays. Doors close five minutes before departure and do not reopen.</li>'
 '<li><b>Bring your confirmation.</b> Your phone or a printout gets you boarding passes with your coach and seats at the depot, or a souvenir ticket at the Santa train entrance. The whole party has to be there together.</li>'
 '<li><b>Delays happen.</b> The train is a guest on a freight and commuter line, and waits of an hour or more are rare but possible. There are no refunds for delays, only for cancellations.</li>'
 '<li><b>Tickets are non-refundable.</b> Miss a regular train and you can call (817) 410-3185 to move to another day if seats allow; missed North Pole Express trains are not refunded or moved.</li>'
 '<li><b>Phones are fine, radios are not.</b> Cell phones can stay on, there is no Wi-Fi, and two-way radios are banned on board.</li>'
 '<li><b>In Fort Worth</b> Stockyards parking is in private lots, usually $10 to $15 on weekends. You cannot ride Stockyards to Grapevine and back in one day, but one-way tickets to Grapevine are sold when seats allow.</li></ul>'
 + panel + '</section>')

share = ('<aside class="amx amx-share gvx-share" aria-labelledby="amx-share-h" data-ke-skip><div><h2 id="amx-share-h">Planning Grapevine with someone?</h2><p>Send them the Santa train times, the bench prices and the Christmas parking notes.</p><div class="amx-share__b">'
 '<button type="button" class="amx-btn amx-btn--go" data-amx-share="native" hidden>Share</button><button type="button" class="amx-btn" data-amx-share="copy">Copy link</button>'
 + ''.join('<a class="amx-chip" data-amx-share="%s" data-ke-skip data-no-rbo%s href="#">%s</a>' % (k, '' if k in ('sms', 'email') else ' target="_blank" rel="noopener"', n)
           for k, n in [('sms', 'Text'), ('whatsapp', 'WhatsApp'), ('facebook', 'Facebook'), ('pinterest', 'Pinterest'), ('email', 'Email'), ('x', 'X'), ('threads', 'Threads'), ('bluesky', 'Bluesky'), ('reddit', 'Reddit')]) +
 '</div></div></aside>')

def S(href, label): return '<li><a href="%s" target="_blank" rel="noopener">%s<span class="rtt-sr"> (opens in a new tab)</span></a></li>' % (href, label)
src = ('<details class="rtt-post__box rtt-mu-src"><summary class="rtt-post__box-k">Sources</summary><ul>'
 + S(GV + '/gvrr/', 'Grapevine Vintage Railroad home page')
 + S(GV + '/christmas-capital-of-texas/north-pole-express/', 'Santa&rsquo;s North Pole Express')
 + S(GV + '/christmas-capital-of-texas/north-pole-express/dates-times/', 'North Pole Express dates and times')
 + S(GV + '/christmas-capital-of-texas/north-pole-express/faq/', 'North Pole Express FAQ')
 + S(GV + '/christmas-capital-of-texas/north-pole-express/parking-directions/', 'North Pole Express parking')
 + S(NPE_TL, 'Grapevine TicketLine: North Pole Express 2026')
 + S(GV + '/gvrr/about-the-railroad/history/', 'History')
 + S(GV + '/gvrr/about-the-railroad/meet-the-trains/', 'Meet the trains')
 + S(GV + '/gvrr/about-the-railroad/seating-options/', 'Seating options')
 + S(GV + '/gvrr/schedule-and-pricing/', 'Regular weekly excursions')
 + S(GV + '/gvrr/special-events/', 'Special event trains')
 + S(GV + '/gvrr/plan-your-visit/faqs/', 'Frequently asked questions')
 + S(GV + '/gvrr/plan-your-visit/getting-here/directions/', 'Directions and ticket office hours')
 + S(GV + '/gvrr/plan-your-visit/groups/train-charters-private-events/', 'Charters and private events')
 + '</ul><p>Schedules, fares, policies and history from the City of Grapevine&rsquo;s railroad pages and its TicketLine, checked December 8, 2026. Photos courtesy of the Grapevine Convention &amp; Visitors Bureau. Our first version of this page, from October 19, 2026, also drew on Wikipedia.</p></details>')

# ---------- FAQ ----------
faqs = [
 ('How much are Grapevine Vintage Railroad tickets?', 'On the regular trips, checked December 8, 2026: Cotton Belt Route $22 Touring and $26 First Class; Bear Creek Short Line $12 and $14; Trinity River $12, $14 or $20 for an Ambassador table seat. Cotton Belt Ambassador tables are $72 for a bench of two. Santa&rsquo;s North Pole Express is $90 to $100 a two-person bench. Children under 4 ride regular trips free on a lap.'),
 ('How long is the Grapevine Christmas train ride?', 'Santa&rsquo;s North Pole Express lasts about 45 minutes once you are aboard. Plan on more time around it: check in at least 30 minutes ahead, and the city suggests arriving 90 minutes early on weekends because of Christmas parking.'),
 ('Is the Grapevine Christmas train the Polar Express?', 'No. Grapevine&rsquo;s train is its own trademarked Santa&rsquo;s North Pole Express, not a licensed Polar Express ride. It has carols with the elves Holly and Frosty, a visit from Santa, a silver bell, a cookie and chocolate milk in a keepsake mug, and pajamas are encouraged.'),
 ('When does the North Pole Express run in 2026?', 'November 27 to December 30, 2026, with up to seven boardings a day at 10 and 11:30 am and 1, 2:30, 5, 6:30 and 8 pm. There are no trains December 24 and 25, December 26 starts at 2 pm, Thursdays December 10 and 17 end with a 4 pm train, and December 3 ran from Stockyards Station in Fort Worth.'),
 ('Are North Pole Express tickets sold out?', 'Mostly. On December 8, 2026 the TicketLine calendar offered only Wednesday December 9 at 10 am and 1 pm; every other remaining date showed no benches online. Seats can come back, so check the calendar again, and buy only through TicketLine or the city&rsquo;s own sites.'),
 ('Is there a Christmas wine train in Grapevine?', 'Yes. The Christmas Wine Train ran November 20 and runs December 10 and 17, 2026, but all three were at capacity when we checked. The next wine train is the Sweetheart Wine Train on February 12 and 13, 2027.'),
 ('Where do you board the Grapevine Vintage Railroad?', 'At the 1888 Cotton Belt depot, 705 S. Main St., Grapevine, TX 76051, on the east side of Main Street just north of Dallas Road. The Trinity River trip is the exception: it boards at Stockyards Station, 140 E. Exchange Ave., Fort Worth.'),
 ('Where do you park for the Grapevine train?', 'Most of the year, free at the depot, at 636 and 702 S. Main and at 307 and 410 W. Dallas Rd., or in the Grapevine Main garage at 255 E. Dallas Rd. (free 90 minutes, then $1 an hour). During the Christmas season there is no parking at the depot, Main Street closes to cars Friday to Sunday, and a free shuttle runs from 1201 S. Main.'),
 ('Does the Grapevine train go to the Fort Worth Stockyards?', 'Yes, the Cotton Belt Route does. It leaves Grapevine about 12:40 pm, reaches the Stockyards around 2:30, gives you about two hours including the 4 pm cattle drive, leaves at 4:45 and gets back about 7:15 pm. Each way takes about an hour and a half.'),
 ('What is the shortest Grapevine Vintage Railroad ride?', 'The Stockyards Trinity River Excursion, about 45 minutes from Fort Worth across the Trinity River to Trinity Park and back, leaving at 3 pm. From Grapevine, the Saturday morning Bear Creek Short Line is about 90 minutes. The railroad recommends these two for infants and young children.'),
 ('What locomotives does the Grapevine Vintage Railroad have?', 'Four: Puffy, No. 2248, an 1896 Cooke steam ten-wheeler that once pulled a train carrying President Taft and is now under restoration; Vinny, No. 2199, a 1953 GP7 diesel that pulls most trips; and two 1957 FL9s, Nos. 2014 and 2016, built for the New Haven.'),
 ('Is Puffy the steam engine running?', 'Not right now. The railroad says Engine 2248 is out of service for restoration, and the regular weekly trains are pulled by the diesel Vinny. Puffy came to Grapevine in 1993 and was bought by the railroad in July 2000.'),
 ('Who owns the Grapevine Vintage Railroad?', 'The City of Grapevine owns and operates it. Its tickets are sold through Grapevine TicketLine, the same system the city uses for its festivals, and the Santa train is part of the city&rsquo;s Christmas Capital of Texas season.'),
 ('Does the Grapevine Vintage Railroad offer discounts?', 'There is a military discount for service members and their families on the Cotton Belt Route, and parties of 12 or more get a group rate on regular weekly trips. Both are booked by phone at (817) 410-3149. Gift certificates are sold through the same office. The railroad does not advertise coupon site deals.'),
 ('Is there a Day Out With Thomas in Grapevine?', 'Yes, usually on two weekends in October, presented by Mattel with the Museum of the American Railroad. It is listed for October 2027; for Thomas ticket questions the railroad refers you to the museum at (214) 428-0101.'),
 ('Is there a dinosaur train in Grapevine?', 'Not on the railroad&rsquo;s 2027 special events list. Its family theme trains are the Easter Bunny Express, Day Out With Thomas, Trick &rsquo;R Treat Trains and Santa&rsquo;s North Pole Express.'),
 ('Can you bring a stroller on the Grapevine train?', 'Not while the train is moving. Strollers and car seats are not allowed aboard, children ride in a lap or in their own seat, and the North Pole Express has a free stroller valet.'),
 ('What happens if the train is late or I miss it?', 'The railroad shares its track with freight trains, Amtrak and TEXRail, so arrival times are approximate and there are no refunds for delays, only for cancellations. If you miss a regular train, call (817) 410-3185 to try another day. Missed North Pole Express trains are not refunded.'),
]
faq_html = '<div class="rtt-post__faq">' + ''.join('<details id="faq-%d"><summary>%s</summary><p>%s</p></details>' % (i + 1, q, a) for i, (q, a) in enumerate(faqs)) + '</div>'
nf = len(faqs)
faq = '<h2 id="faq">Grapevine Vintage Railroad: <em>%d questions riders ask</em></h2>' % nf + faq_html
route = '<nav class="rtt-route-crumb" aria-label="Back"><a href="/museums/train-museums-texas">Back to train museums in Texas</a></nav>'

# ---------- structured data ----------
def plain(s):
    s = re.sub(r'<[^>]+>', '', s)
    for k, v in (('&rsquo;', '’'), ('&ldquo;', '“'), ('&rdquo;', '”'), ('&amp;', '&')): s = s.replace(k, v)
    return s
g = ld['@graph']
OP = PU + '#operator'
def offer(name, price, url):
    return {'@type': 'Offer', 'name': name, 'price': '%.2f' % price, 'priceCurrency': 'USD', 'url': url}
IMG = [SV + P_PUFFY, SV + P_BOARD, SV + P_FL9]
ADDR = {'@type': 'PostalAddress', 'streetAddress': '705 S. Main St.', 'addressLocality': 'Grapevine', 'addressRegion': 'TX', 'postalCode': '76051', 'addressCountry': 'US'}
for x in g:
    t = x.get('@type')
    if t == 'FAQPage':
        x['mainEntity'] = [{'@type': 'Question', '@id': PU + '#faq-%d' % (i + 1), 'name': plain(q), 'acceptedAnswer': {'@type': 'Answer', 'text': plain(a)}} for i, (q, a) in enumerate(faqs)]
    elif t == ['TouristAttraction', 'Museum']:
        x['description'] = plain(re.search(r'<p class="rtt-post__lede">(.*?)</p>', top).group(1))
        x['address'] = ADDR
        x['hasMap'] = 'https://www.google.com/maps/search/?api=1&query=Grapevine%20Vintage%20Railroad%2C%20705%20S.%20Main%20St.%2C%20Grapevine%2C%20TX%2076051'
        x['priceRange'] = '$12 to $100'
        x['telephone'] = '+1-817-410-3185'
        x['openingHoursSpecification'] = [
            {'@type': 'OpeningHoursSpecification', 'name': 'Depot ticket office, Saturdays', 'dayOfWeek': 'Saturday', 'opens': '09:00', 'closes': '14:00'},
            {'@type': 'OpeningHoursSpecification', 'name': 'Depot ticket office, Sundays', 'dayOfWeek': 'Sunday', 'opens': '11:00', 'closes': '14:00'},
            {'@type': 'OpeningHoursSpecification', 'name': 'Santa’s North Pole Express boardings', 'dayOfWeek': ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'], 'opens': '10:00', 'closes': '20:45', 'validFrom': '2026-11-27', 'validThrough': '2026-12-30'}]
        x['amenityFeature'] = [{'@type': 'LocationFeatureSpecification', 'name': n, 'value': v} for n, v in [
            ('Train rides', True), ('Free parking', 'Most of the year; Christmas season lots differ'), ('Restrooms on day coaches', True), ('Accessible seating', 'North Pole Express accessible seats by phone')]]
        x['additionalProperty'] = [{'@type': 'PropertyValue', 'name': n, 'value': v} for n, v in [
            ('Owner', 'City of Grapevine'),
            ('Santa’s North Pole Express 2026', 'November 27 to December 30, about 45 minutes, $90, $96 or $100 per two-person bench; lap rider under 2 $6'),
            ('Cotton Belt Route fares', 'Touring $22, First Class $26, Ambassador $72 per bench of two'),
            ('Bear Creek Short Line fares', 'Touring $12, First Class $14; Saturdays 10:40 am, about 90 minutes'),
            ('Trinity River Excursion fares', 'Touring $12, First Class $14, Ambassador $20; 3 pm from Stockyards Station, about 45 minutes'),
            ('Children', 'Under 4 ride regular trips free on a lap')]]
        x['image'] = IMG
    elif x.get('@id') == OP:
        x['name'] = 'Grapevine Vintage Railroad'
        x['alternateName'] = 'GVRR'
        x['parentOrganization'] = {'@type': 'GovernmentOrganization', 'name': 'City of Grapevine'}
    elif t == 'WebPage':
        x['dateModified'] = '2026-12-08'; x['lastReviewed'] = '2026-12-08'
    elif t == 'BlogPosting':
        x['dateModified'] = '2026-12-08'
NU = GV + '/christmas-capital-of-texas/north-pole-express/'
g.append({'@type': 'TouristTrip', '@id': PU + '#north-pole-express', 'name': 'Santa’s North Pole Express at Grapevine Vintage Railroad',
          'description': 'A 45-minute Christmas train from the 1888 Cotton Belt depot in Grapevine with carols, a visit from Santa, a silver bell, a cookie and chocolate milk in a keepsake mug. November 27 to December 30, 2026; seats sold by the two-person bench.',
          'provider': {'@id': OP}, 'touristType': 'Families with young children', 'image': SV + P_BOARD,
          'offers': [offer('Bench for two, lowest price', 90, NPE_TL), offer('Bench for two, highest price', 100, NPE_TL), offer('Lap rider under 2', 6, NPE_TL)]})
CU = GV + '/gvrr/schedule-and-pricing/cotton-belt-route/'
g.append({'@type': 'TouristTrip', '@id': PU + '#cotton-belt-route', 'name': 'Cotton Belt Route', 'description': 'Round trip from Grapevine to the Fort Worth Stockyards with about two hours to explore, about 90 minutes each way.',
          'provider': {'@id': OP}, 'touristType': 'Families', 'offers': [offer('Touring Class', 22, CU), offer('First Class', 26, CU), offer('Ambassador Class bench for two', 72, CU)]})
g.append({'@type': 'TouristTrip', '@id': PU + '#bear-creek', 'name': 'Grapevine Bear Creek Short Line', 'description': 'A 90-minute Saturday morning round trip from Grapevine toward North Richland Hills and back.',
          'provider': {'@id': OP}, 'touristType': 'Families with young children', 'offers': [offer('Touring Class', 12, TL + 'bear-creek-excursion-2027'), offer('First Class', 14, TL + 'bear-creek-excursion-2027')]})
g.append({'@type': 'TouristTrip', '@id': PU + '#trinity-river', 'name': 'Stockyards Trinity River Excursion', 'description': 'A 45-minute round trip from Stockyards Station in Fort Worth across the Trinity River to Trinity Park.',
          'provider': {'@id': OP}, 'touristType': 'Families with young children', 'offers': [offer('Touring Class', 12, TL + 'stockyards-trinity-river-excursion-2027'), offer('First Class', 14, TL + 'stockyards-trinity-river-excursion-2027'), offer('Ambassador Class', 20, TL + 'stockyards-trinity-river-excursion-2027')]})
assert not any(x.get('@type') == 'Event' for x in g)
ldj = '<script type="application/ld+json">' + json.dumps(ld, ensure_ascii=False).replace('</', '<\\/') + '</script>'

# ---------- css / js ----------
css = amx_css.replace('</style>',
 '.rtt-post.rtt-post.amx-page .amx-tbl td:last-child{white-space:normal;min-width:180px}'
 '.amx-share.gvx-share{grid-template-columns:1fr!important}'
 '.rtt-post.rtt-post.amx-page .amx-ph img{width:100%;height:auto}'
 '.rtt-post.rtt-post.amx-page .gvx-pair{display:grid;grid-template-columns:1fr 1fr;gap:14px}'
 '@media(max-width:640px){.rtt-post.rtt-post.amx-page .gvx-pair{grid-template-columns:1fr}}'
 '.rtt-post.rtt-post.amx-page .gvx-board>li>b{min-width:96px}.rtt-post.rtt-post.amx-page .gvx-line svg text{font-size:16px}.rtt-post.rtt-post.amx-page .gvx-line svg{max-width:560px;margin:0 auto;display:block}'
 '</style>')
js = amx_js
js = re.sub(r'NAMES=\{[^}]*\}', lambda m: 'NAMES=' + json.dumps(NAMES, ensure_ascii=False), js, count=1)
old_ut = 'var U="https://www.rallytakesthetrain.com/museums/arkansas-and-missouri-railroad-springdale",T="Arkansas & Missouri Railroad: train rides from Springdale and Van Buren, cars and fares"'
assert old_ut in js
js = js.replace(old_ut, 'var U="%s",T="Grapevine Vintage Railroad, Texas: North Pole Express times, bench prices and Stockyards trains"' % PU)
for a_, b_ in [('museum:"arkansas-missouri"', 'museum:"grapevine-vintage-railroad"'), ('item_id:"arkansas-missouri"', 'item_id:"grapevine-vintage-railroad"'),
               ('city:"Springdale"', 'city:"Grapevine"'), ('b.set("city","Springdale")', 'b.set("city","Grapevine")'),
               ('state:"Arkansas"', 'state:"Texas"'), ('b.set("state","Arkansas")', 'b.set("state","Texas")'),
               ('b.set("gate_version","amx-1")', 'b.set("gate_version","gvrr-grapevine-amx-1")'),
               ('b.set("ride_id","ar-springdale")', 'b.set("ride_id","tx-grapevine")'), ('ride:"ar-springdale"', 'ride:"tx-grapevine"'),
               ('b.set("railroad","Arkansas & Missouri Railroad")', 'b.set("railroad","Grapevine Vintage Railroad")'), ('b.set("town","Springdale")', 'b.set("town","Grapevine")'),
               ('"Pick at least one trip."', '"Choose at least one train."'), ('"The trips, cars and fares for the A&M train: "', '"Grapevine Santa train times, bench prices and parking: "'),
               ('if(window.__amx)return;window.__amx=1;', 'if(window.__gvx)return;window.__gvx=1;')]:
    assert a_ in js, a_
    js = js.replace(a_, b_)
for bad in ('arkansas', 'Arkansas', 'Springdale', 'A&M', 'ar-springdale', '"amx-1"'):
    assert bad not in js, bad

body = (top +
 '<div class="rtt-post rtt-mu-page rtt-mp amx-page rtt-mp-adult">' + toc + xmas + story + roster_sec + line + rides + year + kids + before + near + share
 + '</div>\n<div class="rtt-post rtt-mu-page rtt-mp amx-page amx-tail rtt-mp-adult">' + more + claim + src + faq + route + ldj + '</div>'
 + amx_font + css + js + '\n' + rep_css + '\n<!-- rtt-crosslinks -->\n' + xl_style + xl + '\n')
assert body.count('<details id="faq-') == nf
txt = re.sub(r'<script[\s\S]*?</script>|<style[\s\S]*?</style>', '', body)
for bad in ('—', '–', '&mdash;', '&ndash;', 'agical', 'rtt-s1', 'rtt-mp-rally', 'amazon.com', 'Buy on', 'coloring', 'barnesandnoble'):
    assert bad not in txt, bad
vis = re.sub(r'<[^>]+>', '', txt.replace('<!--', ''))
assert '!' not in vis, re.findall(r'.{30}!.{10}', vis)
open(W + 'body.html', 'w').write(body)
print('ok', len(body), 'faq', nf)
