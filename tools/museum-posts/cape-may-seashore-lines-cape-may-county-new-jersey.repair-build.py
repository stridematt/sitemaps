# Cape May Seashore Lines repair, A&M design (Matt 3:38 pm): Dec 8 researched content and booking links,
# rebuilt in the amx components, plus everything RULE ONE protects from the pre-upgrade page.
import re, json
W = '/home/claude/museum-work/cape-may/'
SLUG = 'cape-may-seashore-lines-cape-may-county-new-jersey'
PU = 'https://www.rallytakesthetrain.com/museums/' + SLUG
cur = open(W + 'cur.html').read()
org = open(W + 'origd.html').read()
am = open('/home/claude/museum-work/am_live.html').read()

def cut(s, a, b, inc=True):
    i = s.find(a); assert i >= 0, a
    j = s.find(b, i); assert j >= 0, b
    return s[i:j + (len(b) if inc else 0)]

# ---------- pieces carried over verbatim ----------
FH = 'https://fareharbor.com/embeds/book/capemayseashorelines/items/%s/?asn=fhdn&amp;asn-ref=rallytakesthetrain-usd&amp;ref=rallytakesthetrain-usd&amp;full-items=yes&amp;flow=no'
def book(pk, key, label, go=True):
    return ('<a class="amx-btn%s" href="%s" target="_blank" rel="noopener sponsored" data-ke-skip data-no-rbo data-amx-book="%s">%s'
            '<span class="rtt-sr"> (opens in a new tab)</span></a>') % (' amx-btn--go' if go else '', FH % pk, key, label)
def ext(href, label):
    return '<a class="amx-link" href="%s" target="_blank" rel="noopener">%s<span class="rtt-sr"> (opens in a new tab)</span></a>' % (href, label)

crumb = cut(cur, '<nav class="rtt-mp-crumb"', '</nav>')
nearby = open(W + 'nearby.html').read()
faq_cur = cut(cur, '<div class="rtt-post__faq">', '</div><nav class="rtt-route-crumb"', inc=False)
assert faq_cur.endswith('</details>')
ld = json.loads(re.search(r'<script type="application/ld\+json">(.*?)</script>', cur, re.S).group(1))

# original page pieces (RULE ONE)
s1 = cut(org, '<section class="rtt-s1"', '</script>')            # look-inside flip book + its background script
assert s1.count('<section class="rtt-s1"') == 1 and 'data-book' in s1
rally = cut(org, '<section class="rtt-mp-sec rtt-mp-rally', '</section>')
more = cut(org, '<div class="rtt-route-more">', '</ul></div>')
claim = cut(org, '<div class="rtt-post__box rtt-post__box--sky rtt-mp-claim">', '</p></div>')
acts = cut(org, '<div class="rtt-mp-acts">', 'Email</a></div>')
passrow = cut(org, '<p class="rtt-mp-row">', '</p>')
socs = cut(org, '<div class="rtt-mp-socs">', '</a></div>')
xl = cut(org, '<section class="rtt-xl"', '</section>')
xl_style = org[org.rfind('<style>', 0, org.find('<section class="rtt-xl"')):org.find('<section class="rtt-xl"')]
assert xl_style.startswith('<style>') and '.rtt-xl{' in xl_style
dm_items = re.findall(r'<li>(.*?)</li>', cut(org, '<div class="rtt-mp-dm">', '</div>'), re.S)
book_font = '<link href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,500;0,9..144,600;1,9..144,500&family=Nunito:wght@400;600;700&display=swap" rel="stylesheet">'

# contact fixes: conductor@ is no longer listed by the railroad (staff directory, Dec 8 2026)
acts = acts.replace('mailto:conductor@seashorelines.org', 'mailto:curt@seashorelines.org')
acts = acts.replace('query=Cape%20May%20Seashore%20Lines%2C%20Cape%20May%20County%2C%20NJ', 'query=31%20Mill%20Road%2C%20Woodbine%2C%20NJ%2008270')
acts = acts.replace('>Museum website<', '>Railroad website<')
rally = rally.replace('<section class="rtt-mp-sec rtt-mp-rally rtt-rv"', '<section class="rtt-mp-sec amx rtt-mp-rally rtt-rv"', 1)

amx_css = cut(am, '<style id="amx-css">', '</style>')
amx_js = cut(am, '<script id="amx-js">', '</script>')
amx_font = cut(am, '<link rel="preconnect" href="https://fonts.googleapis.com">', 'display=swap">')

# ---------- new markup ----------
top = ('<div class="rtt-post rtt-mu-page rtt-mp rtt-mp-top" id="rtt-mp-%s" data-slug="%s" data-st="NJ">\n' % (SLUG, SLUG) + crumb +
 '<p class="rtt-post__meta"><span>Richland and Tuckahoe, New Jersey &middot; Updated December 8, 2026 &middot; 13 min read</span></p>'
 '<p class="rtt-post__lede">The Seashore Lines is a working short line that has run freight and passenger trains on the old Reading Company route to Cape May since 1996, and it boards its trains at two country stations: Richland Village in Atlantic County and Tuckahoe in Cape May County.</p></div>\n')

toc = ('<nav class="rtt-post__toc" aria-label="On this page"><p>On this page</p><ol>'
 '<li><a href="#santa">Santa Express departures left</a></li><li><a href="#seats">Coach, lounges or a suite, with fares</a></li>'
 '<li><a href="#story">The Cape May Branch, station by station</a></li><li><a href="#cars">The cars you ride in</a></li>'
 '<li><a href="#seasons">Trains the rest of the year and ticket alerts</a></li><li><a href="#kids">The 85 minutes, with small children</a></li>'
 '<li><a href="#rtt-look-inside">Look inside the book</a></li><li><a href="#go">Know before you go</a></li>'
 '<li><a href="#nearby">Rail stops nearby</a></li><li><a href="#rally">Coloring pages and a book for the drive</a></li><li><a href="#faq">Questions families ask</a></li></ol></nav>')

def cal(rows):
    return '<ul class="amx-cal cmx-deps" role="list">' + ''.join('<li><b>%s</b><span>%s</span></li>' % r for r in rows) + '</ul>'

santa = ('<section class="rtt-mp-sec amx amx-trips" id="santa" aria-labelledby="cmx-santa-h"><h2 id="cmx-santa-h">The Santa Express, from two stations</h2>'
 '<p>For the rest of this December, no day has trains from both stations: Saturdays and the Wednesday before Christmas leave from Tuckahoe, Sundays from Richland. Every trip is the same 85 minutes out along the old Reading line and back, with Santa walking the whole train. The railroad asks you to note your station and departure time carefully before you pay, because tickets cannot be moved to another station without its say-so.</p>'
 '<ol class="amx-list" role="list">'
 '<li class="amx-trip amx-trip--xmas"><div class="amx-trip__n"><b>4</b><span>days left</span></div><div class="amx-trip__b"><h3>From Tuckahoe</h3>'
 '<p class="amx-trip__k">The Cape May County side, about 15 minutes from Ocean City, Marmora, Beesley&rsquo;s Point, Woodbine, Dennisville and Somers Point</p>'
 + cal([('Fri, Dec 11', 'Starlight 6:30 pm'), ('Sat, Dec 12', '10:45 am (coach full), 1:30, 4:10 and 6:30 pm'), ('Sat, Dec 19', '10:45 am, 1:30, 4:10 and 6:30 pm'), ('Wed, Dec 23', '4:00 and 6:30 pm')]) +
 '<p class="amx-trip__fare">31 Mill Road at Railroad Avenue, Tuckahoe. Off County Routes 557 and 659, near Routes 49 and 50; your GPS may want Woodbine, NJ 08270 as the town. Free parking and restrooms.</p>'
 '<div class="amx-trip__act">' + book('171112', 'santa-tuckahoe', 'Book coach from Tuckahoe') + book('597241', 'santa-tuckahoe-first', 'First class', False) +
 ext('https://www.google.com/maps/search/?api=1&amp;query=31%20Mill%20Road%2C%20Woodbine%2C%20NJ%2008270', 'Directions') + '</div></div></li>'
 '<li class="amx-trip amx-trip--xmas"><div class="amx-trip__n"><b>3</b><span>days left</span></div><div class="amx-trip__b"><h3>From Richland Village</h3>'
 '<p class="amx-trip__k">The Atlantic County side, about 15 minutes from Hammonton, Vineland and Mays Landing, and the easier drive from Gloucester and Camden counties</p>'
 + cal([('Sun, Dec 13', '10:45 am, 1:30 and 4:10 pm'), ('Fri, Dec 18', 'Starlight 6:30 pm'), ('Sun, Dec 20', '10:45 am, 1:30 and 4:10 pm')]) +
 '<p class="amx-trip__fare">1272 Harding Highway, Richland, NJ 08350, three miles east of Route 54 and eight miles west of Route 50. Free parking and restrooms.</p>'
 '<div class="amx-trip__act">' + book('171108', 'santa-richland', 'Book coach from Richland') + book('597240', 'santa-richland-first', 'First class', False) +
 ext('https://www.google.com/maps/search/?api=1&amp;query=1272%20Harding%20Highway%2C%20Richland%2C%20NJ%2008350', 'Directions') + '</div></div></li></ol>'
 '<p class="amx-note">Departures as the railroad&rsquo;s FareHarbor calendar listed them on December 8, 2026; seats sell out by the hour close to Christmas, and the booking page shows what is left. Starlight trains are the evening runs, and the railroad suggests pajamas. Tickets are sold by the railroad through FareHarbor; Rally may earn a commission, at no cost to you. Our <a href="/christmas-train-rides/new-jersey/seashore-lines-santa-express-richland-and-tuckahoe">Santa Express page</a> keeps the live dates.</p></section>')

seats = ('<section class="rtt-mp-sec amx amx-cars" id="seats" aria-labelledby="cmx-seats-h"><h2 id="cmx-seats-h">Coach, Comet Lounge, Vista Valley or a suite</h2>'
 '<p>Every class rides the same train for the same 85 minutes, and Santa makes his way through the whole train to see each child. What you are choosing is how much room you have and whether someone brings you hot chocolate.</p>'
 '<div class="amx-tbl" role="region" aria-label="Santa Express fares by class" tabindex="0"><table><thead><tr><th scope="col">Class</th><th scope="col">Ages 13 and up</th><th scope="col">Ages 2 to 12</th><th scope="col">Under 2</th><th scope="col">What you get</th></tr></thead><tbody>'
 '<tr><th scope="row">Coach</th><td>$38.95</td><td>$34.95</td><td>Free</td><td>Two seats each side of the aisle; they face forward but flip around so a family can sit facing each other. Bring modest snacks and soft drinks; there are trash and recycling bins in coach. The only class with a children&rsquo;s fare. On Dec 23, $40.95 and $36.95.</td></tr>'
 '<tr><th scope="row">Comet Lounge</th><td>$65.95</td><td>$65.95</td><td>Free</td><td>First class: deluxe lounge chairs for up to 38. Cookies and hot chocolate come to your seat, and you may bring your own light snacks. Good for a group that wants to spread out.</td></tr>'
 '<tr><th scope="row">Vista Valley lounge</th><td>$76.95</td><td>$76.95</td><td>Free</td><td>First class: 12 lounge chairs in a 1947 Pullman, the smallest public space on the train, with windows on the sides and the end of the car. Cookies and hot chocolate included.</td></tr>'
 '<tr><th scope="row">Private Family Suite</th><td>$325.95</td><td>per suite</td><td>Free</td><td>One of the Vista Valley&rsquo;s drawing rooms: a room of your own for four, with the option to pay for a fifth. Santa still comes to you. Cookies and hot chocolate included.</td></tr>'
 '</tbody></table></div>'
 '<div class="amx-trip__act">' + book('578879', 'vista-tuckahoe', 'Vista Valley from Tuckahoe') + book('578883', 'vista-richland', 'Vista Valley from Richland') +
 book('329346', 'suite-tuckahoe', 'Suite from Tuckahoe', False) + book('578872', 'suite-richland', 'Suite from Richland', False) + '</div>'
 '<p class="amx-note">Santa Express fares for December 2026 on the railroad&rsquo;s FareHarbor pages, checked December 8, 2026. Children under 2 ride free on a lap in every class. Online tickets are non-refundable; a change of date or station, if the railroad can make it, costs a $25 service fee.</p></section>')

prof = ('<figure class="amx-prof" aria-labelledby="cmx-prof-c"><svg viewBox="0 0 720 250" role="img" aria-labelledby="cmx-prof-t cmx-prof-d"><title id="cmx-prof-t">The Seashore Lines, Winslow to Cape May City</title>'
 '<desc id="cmx-prof-d">The railroad drawn as one line running south from Winslow, where it meets Conrail, through Richland Village, Weymouth Township, Tuckahoe and Woodbine, then on through Rio Grande over the Cape May Canal bridge to Cape May City. The Santa Express runs between Richland and Tuckahoe. The track south of Rio Grande is out of service for now.</desc>'
 '<path d="M30 120 C 120 120 150 96 230 96 S 330 132 400 132 S 520 104 600 120" fill="none" stroke="#231c19" stroke-width="3"/>'
 '<path d="M600 120 L 690 150" fill="none" stroke="#231c19" stroke-width="3" stroke-dasharray="6 7"/>'
 '<path d="M650 126 l0 24 M666 132 l0 24" stroke="#5f554f" stroke-width="2"/>'
 '<path d="M150 104 C 190 97 210 96 230 96 S 330 132 400 132" fill="none" stroke="#1f3326" stroke-width="9" stroke-linecap="round" opacity=".9"/>'
 '<g class="amx-svg-dot"><circle cx="30" cy="120" r="7"/><circle cx="150" cy="104" r="7"/><circle cx="262" cy="104" r="5"/><circle cx="400" cy="132" r="7"/><circle cx="480" cy="122" r="5"/><circle cx="600" cy="120" r="5"/><circle cx="690" cy="150" r="7"/></g>'
 '<g class="amx-svg-l"><text x="30" y="96" text-anchor="start">Winslow</text><text x="150" y="80" text-anchor="middle">Richland</text><text x="262" y="132" text-anchor="middle">Weymouth</text><text x="400" y="160" text-anchor="middle">Tuckahoe</text><text x="480" y="100" text-anchor="middle">Woodbine</text><text x="600" y="98" text-anchor="middle">Rio Grande</text><text x="690" y="178" text-anchor="end">Cape May City</text><text x="658" y="118" text-anchor="middle" style="font-size:11px">canal bridge</text></g>'
 '<g class="amx-svg-trip"><path d="M150 214H400" stroke="#1f3326" stroke-width="6"/><text x="160" y="206">Santa Express, Richland to Tuckahoe</text><path d="M30 238H150" stroke="#8c1005" stroke-width="6"/><text x="36" y="232" style="font-size:11.5px">Conrail link</text><path d="M600 238H690" stroke="#b8862a" stroke-width="6" stroke-dasharray="8 6"/><text x="596" y="232" text-anchor="end" style="font-size:11.5px">out of service</text></g></svg>'
 '<figcaption id="cmx-prof-c">Not to scale, north on the left. The Santa Express runs out from your station for about half an hour, pauses a few minutes and comes back the same way.</figcaption></figure>')

def roster(rows):
    return '<dl class="amx-roster">' + ''.join('<div><dt><b>%s</b><span>%s</span></dt><dd>%s</dd></div>' % r for r in rows) + '</dl>'

story = ('<section class="rtt-mp-sec amx" id="story" aria-labelledby="cmx-story-h"><h2 id="cmx-story-h">The Cape May Branch, station by station</h2>'
 '<p>This is the Reading Company&rsquo;s old &ldquo;steel speedway to the shore,&rdquo; built to carry trains from Camden down to Cape May City. Commuter trains stopped in October 1981 and freight in 1983. On May 1, 1996 the Seashore Lines started running both again, which makes 2026 its 30th year.</p>'
 '<p>It is still a real railroad first. Cape May Seashore Lines, reporting mark CMSL, moves products, materials and goods for South Jersey businesses between New Jersey and wider markets, and its freight side keeps its own website at cmsl.seashorelines.org. So passengers ride over working track in the state&rsquo;s southernmost counties, not a museum loop. The routes have shifted over the years: older rail fan pages describe trains over 13 miles between Cape May Court House and Cape May City, and later listings describe the 30-mile round trip between Richland and Tuckahoe on the Beesley&rsquo;s Point Secondary that the excursions use today. Read the line top to bottom as if you were riding south.</p>'
 + prof + roster([
  ('Winslow', 'The north end', 'Where the Seashore Lines hands freight cars to and from Conrail. Passenger trains do not come this far north; this is the railroad&rsquo;s link to the rest of the country.'),
  ('Richland Village', 'Buena Vista Township, Atlantic County. Boarding station', 'Three railroads once ran through this crossroads: the Pennsylvania Railroad&rsquo;s electrified line to Atlantic City, the Reading&rsquo;s line to Cape May, and after 1933 the merged Pennsylvania-Reading Seashore Lines. Local trains stopped calling in 1935, and the last scheduled passenger train passed in October 1981. When the Seashore Lines opened its Richland to Tuckahoe excursions on October 8, 2005, it was the first passenger stop here in 70 years. The station and the crossing watchman&rsquo;s shanty stand where the originals stood, and a concrete abutment of the old Pennsylvania overpass is still just north of the platform.'),
  ('Weymouth Township', 'Special trains only', 'The Fireworks Express drops riders at the Weymouth Township Municipal Commons for the Weymouth Township and Estell Manor fireworks each July, and in 2023 the excursions for the returning Engine 2000 paused at the township&rsquo;s municipal building so riders could photograph it.'),
  ('Tuckahoe', 'Upper Township, Cape May County. Boarding station', 'For more than a century this was the busiest junction on the branch, where the Ocean City line split from the Cape May line. In the summer of 1927 eleven Reading and nine Pennsylvania through round trips ran past on weekdays, bound for Ocean City, Strathmere, Sea Isle City, Avalon, Stone Harbor, Wildwood and Cape May. Three Reading buildings survive and are restored: the 1897 station, the 1906 interlocking tower that worked the switches and signals, and the 1922 steel tank that watered the steam engines.'),
  ('Woodbine', 'Borough of Woodbine', 'Scene of the Woodbine Diamond War. Before dawn on May 17, 1894, a Reading crew arrived from Tuckahoe with 75 men to lay a crossing over the rival West Jersey and Seashore line, locking the rival&rsquo;s night watchman in a boxcar first. The West Jersey sent 200 men from Belleplain, parked a locomotive on the spot, and the two gangs threw ballast, spikes and tools until the sheriff broke it up. A court let the crossing go ahead, and the steel bridge that replaced it in 1898 still carries the line over Dehirsch Avenue.'),
  ('Rio Grande to Cape May City', 'The south end, out of service for now', 'The branch runs on to Cape May over the Seashore Lines&rsquo; moveable bridge across the Cape May Canal. Trains cannot use it for now: the railroad says thieves stripped tie plates and spikes and wrecked crossties over a 15-mile stretch, leaving the track impassable, and Rio Grande to Cape May City service is suspended while it works on a fix.'),
 ]) + '</section>')

consist = ('<svg class="amx-consist" viewBox="0 0 760 90" role="img" aria-label="A Seashore Lines Santa Express: a GP38 diesel, Comet coaches and the Vista Valley observation car at the end"><g fill="none" stroke="#231c19" stroke-width="2">'
 '<rect x="8" y="30" width="112" height="38" rx="5" fill="#8c1005"/><rect x="18" y="38" width="22" height="14" fill="#f3ead8"/><path d="M120 52h10"/>'
 + ''.join('<rect x="%d" y="30" width="120" height="38" rx="3" fill="#dfe3e6"/><path d="M%d 40h112" stroke="#1f3326" stroke-width="4"/><path d="M%d 60h112" stroke="#8c1005" stroke-width="3"/><path d="M%d 52h10"/>' % (x, x + 4, x + 4, x + 120) for x in (130, 260, 390)) +
 '<path d="M520 30h150a40 19 0 0 1 0 38H520z" fill="#d7c7a3"/>' + ''.join('<rect x="%d" y="38" width="14" height="12" fill="#f8f4ea"/>' % x for x in range(530, 680, 24)) +
 '</g><g class="amx-svg-l" style="font-size:11.5px"><text x="64" y="86" text-anchor="middle">GP38</text><text x="320" y="86" text-anchor="middle">Comet coaches and the Comet Lounge</text><text x="600" y="86" text-anchor="middle">Vista Valley</text></g></svg>')

dm = ''.join('<li>%s</li>' % x for x in dm_items)
cars = ('<section class="rtt-mp-sec amx amx-cars" id="cars" aria-labelledby="cmx-cars-h"><h2 id="cmx-cars-h">The cars you ride in</h2>'
 '<p>Almost everything on this railroad worked in New Jersey before. Ask a crew member which car you are in; there is usually a story.</p>' + consist + roster([
  ('Vista Valley', 'Pullman, 1947', 'Built for the Santa Fe&rsquo;s Super Chief and run at the back of that train until 1974, with a rounded end that was squared off in 1955. It still has its four drawing rooms (now the family suites) and the big art deco lounge. The railroad likes to point out that this is the kind of car Cary Grant and Eva Marie Saint rode in <i>North by Northwest</i>.'),
  ('Comet I coaches 1786, 1753 and 1737', 'Pullman-Standard, 1970 and 1971', 'Commuter cars from the Erie Lackawanna and New Jersey DOT push-pull trains in north Jersey, later NJ Transit, retired in 2006. Car 1786 was rebuilt for first class and repainted in 2025 in its original midnight blue window band and red stripe; 1753 followed. Car 1737, bought in December 2025, wears red, white and blue for the railroad&rsquo;s 30th year.'),
  ('Budd cars M-407 and M-410', 'Budd Company, 1950 and 1951', 'Two of the twelve stainless steel Rail Diesel Cars the Pennsylvania-Reading Seashore Lines ran to Atlantic City, Wildwood, Ocean City and Cape May. On June 30, 1982, M-410 ran alone as train 129, the last train into Atlantic City before that service stopped. The Seashore Lines restored both in 1996.'),
  ('GP38 locomotives 2000, 2011 and 2012', 'General Motors EMD, 1967 to 1970', 'Three of the fifteen diesels bought new by the Pennsylvania-Reading Seashore Lines. They went to Conrail in 1976 and came home to south Jersey in 2022 to pull Seashore Lines freight and passenger trains. Every train here is diesel; there is no steam.'),
 ]) +
 '<div class="amx-show rtt-mp-dm"><p><b>Don&rsquo;t miss</b>Two things you will not find on a museum loop.</p><ul class="amx-dos" role="list">' + dm + '</ul></div>'
 '<p class="amx-note">One more credit: the railroad lent its crews, cars and track in Atlantic and Cape May counties to Universal Studios for Steven Spielberg&rsquo;s <i>Disclosure Day</i>, rehearsed in February 2025 and filmed in March 2025.</p></section>')

alert_form = cut(cur, '<form class="cmx-alert"', '</form>')
labels = re.findall(r'<label><input type="checkbox" name="s" value="([^"]+)"( checked)?><span>([^<]+)</span></label>', alert_form)
assert labels, 'alert labels'
NAMES = {v: n for v, c, n in labels}
seasons = ('<section class="rtt-mp-sec amx amx-year" id="seasons" aria-labelledby="cmx-yr-h"><h2 id="cmx-yr-h">Trains the rest of the year</h2>'
 '<p>The Seashore Lines runs a handful of event trains a year rather than a daily timetable. When we checked on December 8, 2026, the railroad&rsquo;s ticket system already had Valentine&rsquo;s and Easter trains set up for 2027 but no dates on sale.</p>'
 '<ul class="amx-cal" role="list">'
 '<li><b>February</b><span>Valentine&rsquo;s Express. A 75-minute first class trip for adults 21 and over, with hot and cold hors d&rsquo;oeuvres, desserts, chocolate, flowers and live music. Bring your own wine or beer.</span></li>'
 '<li><b>Spring</b><span>Easter Bunny Express. A one-hour family ride from Richland or Tuckahoe. The Easter Bunny visits everyone on board, every child gets a small gift, and musicians play.</span></li>'
 '<li><b>July 3</b><span>Fireworks Express. Park at Richland and ride to the Weymouth Township and Estell Manor fireworks. The train carries your strollers, lawn chairs and coolers, and brings you back after the show. 2026 was its sixth year.</span></li>'
 '<li><b>November</b><span>Veterans Express. Two patriotic trips from Richland with a 1940s USO style show by the Satin Dollz. Veterans and three family members ride free with a reserved ticket; anyone else can buy a seat.</span></li>'
 '<li><b>Dec, one night</b><span>Grown-Ups Night. The Santa Express for the 21 and over crowd in the Comet Lounge, with food, live music and bring your own beer or wine.</span></li>'
 '<li><b>Any time</b><span>Charters. Birthday parties, Christmas parties, school trips, fundraisers and company events. Charter a section or a whole car and bring your own food. Ask Curt Hudson, the passenger services director, at <a href="mailto:curt@seashorelines.org">curt@seashorelines.org</a>.</span></li></ul>'
 '<form class="amx-alert" id="ticket-alerts" novalidate aria-labelledby="cmx-al-h"><h3 id="cmx-al-h">Get one email when tickets go on sale</h3><p>Pick the trains you would ride. We send a note when the railroad opens booking, and nothing else.</p>'
 '<fieldset><legend class="rtt-sr">Trains to hear about</legend>' + ''.join('<label><input type="checkbox" name="s" value="%s"%s><span>%s</span></label>' % l for l in labels) + '</fieldset>'
 '<div class="amx-alert__row"><label class="rtt-sr" for="amx-email">Your email</label><input id="amx-email" type="email" autocomplete="email" inputmode="email" placeholder="you@example.com" required><button type="submit" class="amx-btn amx-btn--go"><span>Email me the dates</span></button></div>'
 '<p class="amx-alert__err" role="alert"></p><p class="amx-alert__fine">Sent by Rally Takes the Train, not by the Seashore Lines. One click unsubscribes you. <a href="/privacy">Privacy policy</a></p><p class="amx-alert__ok" role="status" hidden></p></form></section>')

kids = ('<section class="rtt-mp-sec amx" id="kids" aria-labelledby="cmx-kids-h"><h2 id="cmx-kids-h">The 85 minutes, with small children</h2>'
 '<p>Santa comes to the children, not the other way around. He walks through each car with his helpers and stops at every seat, and riders on the railroad&rsquo;s own review page keep mentioning how patient he is with toddlers who are not sure about him yet. That makes this an easy first Santa visit for a shy two-year-old: nobody has to wait in a line or be carried up to a stranger.</p>'
 '<ul class="amx-age" role="list"><li><b>40 min before</b><span>Arrive, park free, and one adult checks in at the ticket window for the whole group.</span></li>'
 '<li><b>Departure</b><span>The train leaves on time; it does not wait for late parties.</span></li>'
 '<li><b>First half hour</b><span>Out along the old Reading line, with Santa and his helpers making their way down the aisle.</span></li>'
 '<li><b>Turnaround</b><span>A short pause of a few minutes before heading back.</span></li>'
 '<li><b>Last half hour</b><span>Back to the same station. Photos with Santa happen at your seat, so keep the phone handy.</span></li></ul>'
 '<p>The cars are heated, there is a restroom on board and at both stations, and strollers are welcome but the conductor stows them as you board. Children under 2 ride free on your lap. The evening Starlight trains are the same ride after dark, and pajamas are encouraged.</p>'
 '<p>The trains do run in snow. If the railroad cancels for weather it posts the notice on its Facebook page and website, and that is the only case in which tickets are refunded. On a summer trip, bring water and sun protection.</p></section>')

panel = ('<h3 class="amx-h3">At a glance, and who to ask</h3><div class="rtt-mp-panel cmx-panel">'
 '<div class="rtt-mp-glance cmx-glance"><dl class="amx-roster">'
 '<div><dt><b>When</b><span>Event trains on set dates</span></dt><dd>No daily timetable. The Santa Express runs through December 23, 2026; 2027 trains go on sale a season at a time.</dd></div>'
 '<div><dt><b>Fares</b><span>Santa Express 2026</span></dt><dd>Coach $38.95 ages 13 and up, $34.95 ages 2 to 12; first class from $65.95; under 2 free on a lap.</dd></div>'
 '<div><dt><b>Train rides</b><span>Diesel, on the old Reading line</span></dt><dd>Out and back from Richland Village or Tuckahoe, with special trips to Weymouth and Woodbine.</dd></div>'
 '<div><dt><b>Best for</b><span>All ages</span></dt><dd>Shore vacationers, a first Santa visit and rail fans.</dd></div>'
 '<div><dt><b>Passenger office</b><span>Fall 2026 hours</span></dt><dd>Monday to Friday, 9:00 am to 4:00 pm. The office is off-season from January 1 to March 1, so emails take longer then.</dd></div></dl>'
 '<p class="rtt-mp-checked">Dates, fares and office hours as the railroad posts them, checked December 8, 2026. Confirm before you go.</p></div>'
 '<div class="rtt-mp-contact" id="contact"><ul class="amx-dos cmx-contact" role="list">'
 '<li><b>Where</b> Tuckahoe station, 31 Mill Road, and Richland Village station, 1272 Harding Highway</li>'
 '<li><b>Railroad office and freight</b> <a href="tel:+16096021264">(609) 602-1264</a>, <a href="mailto:acmacrie@seashorelines.org">acmacrie@seashorelines.org</a></li>'
 '<li><b>Passenger services</b> Curt Hudson, <a href="mailto:curt@seashorelines.org">curt@seashorelines.org</a>, <a href="tel:+16094050976">(609) 405-0976</a></li>'
 '<li><b>Also</b> Alex Chmelowitz, <a href="mailto:alex@seashorelines.org">alex@seashorelines.org</a>, <a href="tel:+16094641258">(609) 464-1258</a></li>'
 '<li><b>Websites</b> <a href="https://www.seashorelines.org/" target="_blank" rel="noopener">seashorelines.org<span class="rtt-sr"> (opens in a new tab)</span></a> for passengers, <a href="https://cmsl.seashorelines.org/" target="_blank" rel="noopener">cmsl.seashorelines.org<span class="rtt-sr"> (opens in a new tab)</span></a> for freight</li></ul>'
 '<p class="rtt-mu-k rtt-mp-k2">Follow Cape May Seashore Lines</p>' + socs + acts + '</div></div>' + passrow)

go = ('<section class="rtt-mp-sec amx" id="go" aria-labelledby="cmx-go-h"><h2 id="cmx-go-h">Know before you go</h2>'
 '<div class="amx-depots"><div><h3>Tuckahoe station</h3><p>31 Mill Road at Railroad Avenue, Upper Township, south of Route 49 and west of Route 50. The 1897 station, 1906 tower and 1922 water tank are all original Reading buildings. Free parking and restrooms.</p>'
 + ext('https://www.google.com/maps/search/?api=1&amp;query=31%20Mill%20Road%2C%20Woodbine%2C%20NJ%2008270', 'Directions') + '</div>'
 '<div><h3>Richland Village station</h3><p>1272 Harding Highway (US 40), Richland, NJ 08350, in Buena Vista Township. The station and watchman&rsquo;s shanty stand on their original spots. Free parking and restrooms.</p>'
 + ext('https://www.google.com/maps/search/?api=1&amp;query=1272%20Harding%20Highway%2C%20Richland%2C%20NJ%2008350', 'Directions') + '</div></div>'
 '<ul class="amx-dos" role="list">'
 '<li><b>Screenshot your confirmation.</b> Every ticket is will call. One person per group shows the confirmation page or an ID at the station&rsquo;s ticket window and gets the paper tickets.</li>'
 '<li><b>Come 30 to 40 minutes early.</b> Missed trains are not refunded and the train will not hold for you. A reminder email arrives 24 to 36 hours before departure.</li>'
 '<li><b>Book a group of eight or more in one order</b> so you sit together in the same car, or add a note to your booking.</li>'
 '<li><b>No confirmation page after paying?</b> Email <a href="mailto:alex@seashorelines.org">alex@seashorelines.org</a> or <a href="mailto:curt@seashorelines.org">curt@seashorelines.org</a> with the name on the order. Your card statement will say FH* Cape May Seashore.</li>'
 '<li><b>Walk-up seats are rare.</b> A few may be sold at the station once every ticketed rider is seated, but the nearer it gets to Christmas, the less likely.</li>'
 '<li><b>Hold small hands on the platform.</b> These are working tracks with no fences between you and the rails.</li>'
 '<li><b>Only service animals ride.</b> Smoking is banned on trains, platforms and in stations, and bicycles go by reservation only.</li></ul>'
 + panel +
 '<h3 class="amx-h3">Making a shore day of it</h3>'
 '<p>If you are staying in Ocean City, Sea Isle, Avalon, Stone Harbor, the Wildwoods or Cape May, Tuckahoe is your station; it sits on the old junction those shore towns&rsquo; trains all passed through. There is no train into Cape May itself right now, so drive down after the ride for dinner or the Victorian streets. The railroad&rsquo;s site also lists a railbike trip run by Revolution Rail Co., a four-mile out-and-back on Seashore Lines track from behind 609 Lafayette Street in Cape May past the Garrett Family Preserve; check revrail.com for its season before you plan on it.</p>'
 '<p>From Richland, Hammonton, Vineland and Mays Landing are each about 15 minutes away, which makes the Sunday trains an easy morning out for Atlantic and Cumberland County families.</p></section>')

share = ('<aside class="amx amx-share cmx-share--solo" aria-labelledby="amx-share-h" data-ke-skip><div><h2 id="amx-share-h">Sending this to the grandparents?</h2><p>One link with both stations, every departure left and what each seat costs.</p><div class="amx-share__b">'
 '<button type="button" class="amx-btn amx-btn--go" data-amx-share="native" hidden>Share</button><button type="button" class="amx-btn" data-amx-share="copy">Copy link</button>'
 + ''.join('<a class="amx-chip" data-amx-share="%s" data-ke-skip data-no-rbo%s href="#">%s</a>' % (k, '' if k in ('sms', 'email') else ' target="_blank" rel="noopener"', n)
           for k, n in [('sms', 'Text'), ('whatsapp', 'WhatsApp'), ('facebook', 'Facebook'), ('pinterest', 'Pinterest'), ('email', 'Email'), ('x', 'X'), ('threads', 'Threads'), ('bluesky', 'Bluesky'), ('reddit', 'Reddit')]) +
 '</div></div></aside>')

src_cur = cut(cur, '<details class="rtt-post__box rtt-mu-src">', '</details>')
src = src_cur.replace('</ul>', '<li><a href="https://www.seashorelines.org/contact-us-staff-directory" target="_blank" rel="noopener">Staff directory, passenger office hours and freight contacts<span class="rtt-sr"> (opens in a new tab)</span></a></li>'
 '<li><a href="https://www.facebook.com/CapeMaySeashoreLines" target="_blank" rel="noopener">Cape May Seashore Lines on Facebook: trip notices and weather cancellations<span class="rtt-sr"> (opens in a new tab)</span></a></li></ul>', 1)
src = re.sub(r'<p>[^<]*checked December 8, 2026\.</p>', '<p>Departures, fares, policies, contacts and history checked December 8, 2026. Earlier route history from rail fan pages and Wikipedia, first checked October 19, 2026.</p>', src)
assert 'Earlier route history' in src

new_faq = [
 ('Is Cape May Seashore Lines a freight railroad?', 'Yes, first of all. Cape May Seashore Lines, reporting mark CMSL, hauls freight for South Jersey businesses and hands cars to Conrail at Winslow. Its freight side has its own site, cmsl.seashorelines.org, and its passenger trains run on the same working track.'),
 ('Is the Seashore Lines train a steam train?', 'No. Its trains are diesel: GP38 locomotives 2000, 2011 and 2012, which came home to south Jersey in 2022, and two restored Budd Rail Diesel Cars, M-407 and M-410, which move under their own power.'),
 ('How do I contact Cape May Seashore Lines?', 'For tickets, schedules and charters, email passenger services director Curt Hudson at curt@seashorelines.org or Alex Chmelowitz at alex@seashorelines.org, or message the railroad on Facebook. The railroad office and freight line is (609) 602-1264. The passenger office keeps Monday to Friday, 9:00 am to 4:00 pm hours in fall 2026 and is off-season January 1 to March 1.'),
]
n0 = faq_cur.count('<details id="faq-')
faq_html = faq_cur[:-len('</div>')] if faq_cur.endswith('</div>') else faq_cur
faq_html += ''.join('<details id="faq-%d"><summary>%s</summary><p>%s</p></details>' % (n0 + 1 + i, q, a) for i, (q, a) in enumerate(new_faq)) + '</div>'
nf = faq_html.count('<details id="faq-')
faq = '<h2 id="faq">Cape May Seashore Lines: <em>%d questions families ask</em></h2>' % nf + faq_html

route = '<nav class="rtt-route-crumb" aria-label="Back"><a href="/museums/train-museums-new-jersey">Back to train museums in New Jersey</a></nav>'

# ---------- structured data ----------
g = ld['@graph']
for x in g:
    if x.get('@type') == 'FAQPage':
        qs = re.findall(r'<details id="(faq-\d+)"><summary>(.*?)</summary><p>(.*?)</p></details>', faq_html, re.S)
        assert len(qs) == nf
        def plain(s): return re.sub(r'<[^>]+>', '', s).replace('&rsquo;', '’').replace('&amp;', '&').replace('&ldquo;', '“').replace('&rdquo;', '”')
        x['mainEntity'] = [{'@type': 'Question', '@id': PU + '#' + i, 'name': plain(q), 'acceptedAnswer': {'@type': 'Answer', 'text': plain(a)}} for i, q, a in qs]
    if x.get('@id', '').endswith('#operator'):
        x['email'] = 'curt@seashorelines.org'
        x['contactPoint'] = [
            {'@type': 'ContactPoint', 'contactType': 'passenger services', 'name': 'Curt Hudson', 'email': 'curt@seashorelines.org', 'telephone': '+1-609-405-0976',
             'hoursAvailable': {'@type': 'OpeningHoursSpecification', 'dayOfWeek': ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], 'opens': '09:00', 'closes': '16:00'}},
            {'@type': 'ContactPoint', 'contactType': 'passenger services', 'name': 'Alex Chmelowitz', 'email': 'alex@seashorelines.org', 'telephone': '+1-609-464-1258'},
            {'@type': 'ContactPoint', 'contactType': 'freight sales', 'email': 'acmacrie@seashorelines.org', 'telephone': '+1-609-602-1264'}]
        x['alternateName'] = list(dict.fromkeys((x.get('alternateName') if isinstance(x.get('alternateName'), list) else [x.get('alternateName')] if x.get('alternateName') else []) + ['CMSL', 'The Seashore Lines']))
        sa = x.get('sameAs') or []
        if 'https://cmsl.seashorelines.org/' not in sa: x['sameAs'] = sa + ['https://cmsl.seashorelines.org/']
assert not any(x.get('@type') == 'Event' for x in g)
ldj = '<script type="application/ld+json">' + json.dumps(ld, ensure_ascii=False).replace('</', '<\\/') + '</script>'

# ---------- css / js ----------
css = amx_css.replace('</style>',
 '.amx-page .amx-cal.cmx-deps{margin:6px 0 14px!important}'
 '.amx-page .cmx-deps>li b{color:var(--pine)}'
 '.rtt-post.rtt-post .amx-trip__act .amx-link{margin-left:4px}'
 '.amx-share.cmx-share--solo{grid-template-columns:1fr!important}'
 '.rtt-post.rtt-post .amx-tbl td:last-child{white-space:normal;min-width:240px}'
 '.amx-show.rtt-mp-dm{display:block;margin:22px 0 10px}.rtt-post.rtt-post .amx-show.rtt-mp-dm ul.amx-dos{margin:10px 0 0!important}'
 '.rtt-post.rtt-post .amx-show.rtt-mp-dm .amx-dos>li{font-size:15.5px}'
 '.cmx-panel{margin:6px 0 10px}'
 '.rtt-post.rtt-post .cmx-glance dl.amx-roster{display:grid!important;grid-template-columns:1fr!important;gap:0!important;margin:8px 0 6px!important}'
 '.rtt-post.rtt-post .cmx-glance dl.amx-roster>div{display:grid!important;grid-template-columns:minmax(0,190px) minmax(0,1fr)!important;gap:4px 20px!important}'
 '.rtt-post.rtt-post .cmx-glance dl.amx-roster :is(dt,dd){text-transform:none!important;letter-spacing:0!important;width:auto!important;padding:0!important;border:0!important}'
 '.rtt-post.rtt-post .cmx-glance dl.amx-roster dt span{font-size:13.5px!important;font-weight:700!important;color:var(--red)!important}'
 '@media (max-width:560px){.rtt-post.rtt-post .cmx-glance dl.amx-roster>div{grid-template-columns:1fr!important}}'
 '.rtt-post.rtt-post .cmx-panel .rtt-mp-contact,.rtt-post.rtt-post .cmx-panel .rtt-mp-contact :is(li,b,p){color:var(--ink)!important;opacity:1!important}'
 '.rtt-post.rtt-post .cmx-panel .cmx-contact>li a{color:var(--red)!important;text-decoration:underline!important;text-underline-offset:3px;overflow-wrap:anywhere}'
 '.rtt-post.rtt-post .cmx-panel .rtt-mp-socs{display:flex;gap:8px;margin:0!important}'
 '.rtt-post.rtt-post .cmx-panel .rtt-mp-soc{display:inline-flex!important;align-items:center;gap:7px;min-height:42px;padding:8px 13px!important;border:1.5px solid var(--rule)!important;border-radius:3px!important;background:var(--tint)!important;color:var(--ink)!important;font:800 14px/1.2 "Nunito",sans-serif!important;text-decoration:none!important;opacity:1!important;width:auto!important;height:auto!important}'
 '.rtt-post.rtt-post .cmx-panel .rtt-mp-soc svg{width:17px;height:17px;fill:var(--ink)!important;color:var(--ink)!important}'
 '.rtt-post.rtt-post .cmx-panel .rtt-mp-soc span{position:static!important;width:auto!important;height:auto!important;clip:auto!important;overflow:visible!important;color:var(--ink)!important}'
 '.cmx-panel .rtt-route-facts{margin:0!important;padding:0!important;background:none!important;border:0!important;box-shadow:none!important}'
 '.rtt-post.rtt-post .cmx-panel .rtt-mp-checked{font-size:13.5px!important;color:var(--mute)!important;margin:6px 0 16px!important}'
 '.cmx-panel .rtt-mp-contact{margin:0!important;padding:0!important;background:none!important;border:0!important;box-shadow:none!important}'
 '.rtt-post.rtt-post .cmx-panel .rtt-mp-contact__list>li a{color:var(--red)!important;text-decoration:underline!important;text-underline-offset:3px}'
 '.rtt-post.rtt-post .cmx-panel .rtt-mp-k2{font:800 15px/1.3 "Nunito",sans-serif!important;color:var(--ink)!important;margin:18px 0 8px!important;text-transform:none!important;letter-spacing:0!important}'
 '.rtt-post.rtt-post.amx-page .rtt-mp-acts{display:flex;flex-wrap:wrap;gap:8px;margin:14px 0 0!important}'
 '.rtt-post.rtt-post.amx-page .rtt-mp-act{display:inline-flex;align-items:center;gap:7px;min-height:44px;padding:9px 14px!important;border:2px solid var(--ink)!important;border-radius:3px!important;background:#fff!important;color:var(--ink)!important;font:800 14.5px/1.2 "Nunito",sans-serif!important;text-decoration:none!important;box-shadow:none!important}'
 '.rtt-post.rtt-post.amx-page .rtt-mp-act--main{background:var(--red)!important;border-color:var(--red)!important;color:#fff!important}'
 '.rtt-post.rtt-post.amx-page .rtt-mp-act svg{width:17px;height:17px}'
 '.rtt-post.rtt-post.amx-page .rtt-mp-row{margin:16px 0 8px!important}'
 '.rtt-post.rtt-post.amx-page .rtt-mp-rally>h2{font-size:clamp(28px,4.4vw,38px)!important}'
 '.rtt-post.rtt-post.amx-page .rtt-mp-claim{border-left:5px solid var(--brass)!important}'
 '</style>')
NM = json.dumps(NAMES, ensure_ascii=False)
js = amx_js
js = re.sub(r'NAMES=\{[^}]*\}', lambda m: 'NAMES=' + NM, js, count=1)
js = js.replace('var U="https://www.rallytakesthetrain.com/museums/arkansas-and-missouri-railroad-springdale",T="Arkansas & Missouri Railroad: train rides from Springdale and Van Buren, cars and fares"',
                'var U="%s",T="Cape May Seashore Lines: the Santa Express from Richland and Tuckahoe, seats, fares and history"' % PU)
js = js.replace('museum:"arkansas-missouri"', 'museum:"cape-may-seashore-lines"').replace('item_id:"arkansas-missouri"', 'item_id:"cape-may-seashore-lines"')
js = js.replace('city:"Springdale"', 'city:"Tuckahoe"').replace('b.set("city","Springdale")', 'b.set("city","Tuckahoe")')
js = js.replace('state:"Arkansas"', 'state:"New Jersey"').replace('b.set("state","Arkansas")', 'b.set("state","New Jersey")')
js = js.replace('b.set("gate_version","amx-1")', 'b.set("gate_version","cmsl-amx-1")')
js = js.replace('b.set("ride_id","ar-springdale")', 'b.set("ride_id","nj-richland-tuckahoe")').replace('ride:"ar-springdale"', 'ride:"nj-richland-tuckahoe"')
js = js.replace('b.set("railroad","Arkansas & Missouri Railroad")', 'b.set("railroad","Cape May Seashore Lines")').replace('b.set("town","Springdale")', 'b.set("town","Tuckahoe")')
js = js.replace('"Pick at least one trip."', '"Pick at least one train."').replace('"The trips, cars and fares for the A&M train: "', '"Both Santa Express stations, the seats and the fares: "')
js = js.replace('if(window.__amx)return;window.__amx=1;', 'if(window.__cmsl)return;window.__cmsl=1;')
for bad in ('arkansas', 'Arkansas', 'Springdale', 'A&M', 'ar-springdale', '"amx-1"'):
    assert bad not in js, bad

body = (top +
 '<div class="rtt-post rtt-mu-page rtt-mp amx-page rtt-mp-adult">' + toc + santa + seats + story + cars + seasons + kids + '</div>\n'
 '<!-- /rtt-post: flip book sits outside the article styles -->\n' + book_font + '\n' + s1 + '\n'
 '<div class="rtt-post rtt-mu-page rtt-mp amx-page rtt-mp-adult">' + go + nearby + rally + more + claim + share + src + faq + route + ldj + '</div>'
 + amx_font + css + js + '\n' + xl_style + xl + '\n')
assert body.count('id="faq-') == nf and body.count('<details id="faq-') == nf
for bad in ('—', '–', '&mdash;', '&ndash;', 'agical'):
    assert bad not in re.sub(r'<script[\s\S]*?</script>', '', body), bad
open(W + 'new.html', 'w').write(body)
print('ok', len(body), 'faq', nf)
