# Great Smoky Mountains Railroad (Bryson City, NC): A&M design (RULE ONE), no Rally ads (RULE ZERO), railroad photos with credit.
import re, json
W = '/home/claude/museum-work/great-smoky-mountains-railroad-bryson-city-north-carolina/'
SLUG = 'great-smoky-mountains-railroad-bryson-city-north-carolina'
PU = 'https://www.rallytakesthetrain.com/museums/' + SLUG
org = open(W + 'orig.html').read()
am = open(W + 'am.html').read()

def cut(s, a, b, inc=True):
    i = s.find(a); assert i >= 0, a
    j = s.find(b, i); assert j >= 0, b
    return s[i:j + (len(b) if inc else 0)]

G = 'https://gsmr.com'
PEX_ETIX = 'https://www.etix.com/ticket/e/1055327/2026-the-polar-expresstrain-ride-gsmr-bryson-city-great-smoky-mountains-railroad'
def ext(href, label, cls='amx-link'):
    return '<a class="%s" href="%s" target="_blank" rel="noopener">%s<span class="rtt-sr"> (opens in a new tab)</span></a>' % (cls, href, label)
def btn(href, label, go=True):
    return ext(href, label, 'amx-btn amx-btn--go' if go else 'amx-btn')
UP = G + '/wp-content/uploads/'
def photo(path, w, h, alt, cap, credit='Great Smoky Mountains Railroad'):
    return ('<figure class="amx-ph"><img src="%s" width="%d" height="%d" alt="%s" loading="lazy" decoding="async">'
            '<figcaption>%s <span>Photo: %s</span></figcaption></figure>') % (UP + path, w, h, alt, cap, credit)
P_WIN = '2024/07/%40bdesignphoto_PolarExpress-1117-scaled-e5a411de.webp'
P_SANTA = '2024/07/%40bdesignphoto_PolarExpress-1297-5757951d.webp'
P_FAM = '2024/07/%40bdesignphoto_PolarExpress-1086-5fa6a415.webp'
P_FONTANA = '2024/06/GSMRR_20043.png'
P_TUNNEL = '2024/06/Tuck_20Tunnel.png'
P_TRESTLE = '2024/07/Tuckasegee_Trestle_975_Horiz.jpg'
P_STEAM = '2024/10/GSMR-trips-6.jpg'
P_TOWN = '2024/10/GSMR-trips-3.jpg'
P_GON = '2024/07/GSMR-Open-Air-Gondola.jpeg'
P_COACH = '2024/06/na6-554e6f50.webp'
P_FIRST = '2024/06/na2-a999dd6d.webp'
BD = 'bdesignphoto for the Great Smoky Mountains Railroad'

# ---------- pieces kept from the original page ----------
crumb = cut(org, '<nav class="rtt-mp-crumb"', '</nav>')
badges = cut(org, '<p class="rtt-mu-badges">', '</p>')
badges = badges.replace('Excursions on scheduled dates most of the year; The Polar Express Nov. 6, 2026 to Jan. 3, 2027',
                        'The Polar Express nightly to January 3, 2027; river trips most of the year')
passrow = cut(org, '<p class="rtt-mp-row">', '</p>\n</div>', inc=False) + '</p>'
assert 'rtt-mu-pass' in passrow and len(re.findall(r'<p[ >]', passrow)) == 1
acts = cut(org, '<div class="rtt-mp-acts">', 'Call</a></div>').replace('>Museum website<', '>Railroad website<')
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
 '<h2 id="nearby">More trains within a mountain drive</h2><p>Bryson City sits in the far corner of the state, so the nearest rides are mostly over the line in Tennessee. '
 'The <a href="/museums/dollywood-express-pigeon-forge-tennessee">Dollywood Express</a> in Pigeon Forge is about 24 miles away as the crow flies (much longer by road over the mountains), '
 'Knoxville&rsquo;s <a href="/museums/three-rivers-rambler-knoxville-tennessee">Three Rivers Rambler</a> about 44, and the <a href="/museums/craggy-mountain-line-woodfin-north-carolina">Craggy Mountain Line</a> trolley at Woodfin, by Asheville, about 50 to the east. '
 'Every other stop in the state is on our <a href="/museums/train-museums-north-carolina">North Carolina train museums and rides</a> list.</p>', 1)

# ---------- top ----------
top = ('<div class="rtt-post rtt-mu-page rtt-mp rtt-mp-top" id="rtt-mp-%s" data-slug="%s" data-st="NC">\n' % (SLUG, SLUG) + crumb +
 '<p class="rtt-post__meta"><span>Bryson City, North Carolina &middot; Updated December 8, 2026 &middot; 15 min read</span></p>'
 '<p class="rtt-post__lede">Every train on this railroad starts and ends at the old depot in Bryson City, on the edge of the Great Smoky Mountains National Park. In December that means The Polar Express, often behind the 1942 steam engine No. 1702; the rest of the year the same track carries families east through the Cowee Tunnel to Dillsboro or west over Fontana Lake into the Nantahala Gorge.</p>'
 + badges + passrow + '</div>\n')

toc = ('<nav class="rtt-post__toc" aria-label="On this page"><p>On this page</p><ol>'
 '<li><a href="#xmas">Cocoa, a silver bell and the 1702</a></li>'
 '<li><a href="#story">Two streaks of rust and a right-of-way</a></li>'
 '<li><a href="#line">East to Dillsboro, west into the gorge</a></li>'
 '<li><a href="#engines">The engines</a></li>'
 '<li><a href="#museum">7,000 Lionel pieces on Greenlee Street</a></li>'
 '<li><a href="#rides">Riding after the holidays</a></li>'
 '<li><a href="#cars">Seats from gondola to table</a></li>'
 '<li><a href="#year">The GSMR calendar and ticket alerts</a></li>'
 '<li><a href="#kids">Which Smokies train for which child</a></li>'
 '<li><a href="#before">Mitchell Street, weather and the fine print</a></li>'
 '<li><a href="#nearby">More trains nearby</a></li><li><a href="#faq">Questions riders ask</a></li></ol></nav>')

# ---------- 1. Christmas ----------
pex = json.load(open(W + 'pex.json'))
MON = {'Dec': 'December', 'Jan': 'January'}
def day_label(d):
    wd, md = d.split(', '); m, n = md.split(' ')
    return '%s %s %d' % (wd, m, int(n))
rows = []
for d, (kind, deps) in pex:
    if d == 'Tue, Dec 08':
        continue
    chips = []
    for t, st, url in deps:
        if st == 'buy':
            chips.append('<a class="gsx-t gsx-t--open" href="%s" target="_blank" rel="noopener">%s<span class="rtt-sr"> seats showing, book on Etix (opens in a new tab)</span></a>' % (url.replace('&', '&amp;'), t))
        elif st == 'hold':
            chips.append('<span class="gsx-t gsx-t--hold">%s<span class="rtt-sr"> on hold</span></span>' % t)
        else:
            chips.append('<s class="gsx-t">%s<span class="rtt-sr"> sold out</span></s>' % t)
    tag = {'steam': 'Steam', 'diesel': 'Diesel', 'eve': 'Steam, Christmas Eve fares'}[kind]
    rows.append('<li class="gsx-d gsx-d--%s"><b>%s<em>%s</em></b><span>%s</span></li>' % (kind, day_label(d), tag, ' '.join(chips)))
nopen = sum(1 for d, (k, deps) in pex for t, st, u in deps if st == 'buy')
board = ('<ul class="amx-cal gsx-board" role="list" aria-label="The Polar Express departures from Bryson City, December 9, 2026 to January 3, 2027, as the railroad&rsquo;s schedule showed them on December 8">'
 + ''.join(rows) + '<li class="gsx-d"><b>Fri Dec 25</b><span>No trains on Christmas Day.</span></li></ul>')
# put Christmas Day in order: move it after Dec 24
b_items = re.findall(r'<li class="gsx-d[^"]*">.*?</li>', board)
xmasday = b_items[-1]; b_items = b_items[:-1]
k = [i for i, x in enumerate(b_items) if 'Thu Dec 24' in x][0]
b_items.insert(k + 1, xmasday)
board = board[:board.index('<li')] + ''.join(b_items) + '</ul>'

xmas = ('<section class="rtt-mp-sec amx amx-trips amx-xmas" id="xmas" aria-labelledby="gsx-xmas-h"><h2 id="gsx-xmas-h">Cocoa, a silver bell and the 1702</h2>'
 '<p>The Great Smoky Mountains Railroad runs one of the licensed Polar Express trains, the story of Chris Van Allsburg&rsquo;s book acted out on a real train. Most trains leave the Bryson City depot in the evening for a ride of about an hour and a quarter. Chefs in each car pour hot chocolate and hand out a treat while the book is read aloud to the film&rsquo;s soundtrack; at the North Pole Santa climbs aboard, walks every coach and gives each child a silver sleigh bell, and the carols carry you back to town. '
 'On most nights from December 11 to 26, and again on New Year&rsquo;s Eve, the train is pulled by steam; the other nights use a diesel and cost less.</p>'
 '<ol class="amx-list" role="list">'
 '<li class="amx-trip amx-trip--xmas"><div class="amx-trip__n"><b>75</b><span>minutes round trip</span></div><div class="amx-trip__b"><h3>THE POLAR EXPRESS&trade; Train Ride</h3>'
 '<p class="amx-trip__k">November 6, 2026 to January 3, 2027 from the Bryson City depot. Most evenings have trains at 5, 6:40 and 8:20 pm; Saturdays add 11 am and 1 pm trains, Sundays a 1 pm, and December 21 to 23 a 3 pm. Christmas Eve runs at 1, 3, 5 and 6:40 pm, New Year&rsquo;s Eve at 5:30 and 7:05 pm, and there is no train on Christmas Day.</p>'
 '<p class="amx-trip__fare">All-in starting prices, per seat: Coach $50.85 for 13 and up, $33.52 for ages 2 to 12, and $0 for babies under 2, who still need their own seat. Crown $57.50, sold as a two or four seat section. Premium Crown $66.16 at a table for four. First Class $71.94 at a table for two or four. Steam nights, peak nights and Christmas Eve cost more: the schedule tops out at $92.45 a seat on steam nights and $115.28 on Christmas Eve.</p>'
 '<p>Coach and Premium Crown are the vintage cars with windows that open, ceiling fans and heat; Premium Crown&rsquo;s wooden interiors are the ones that look most like the film. Crown and First Class are climate controlled with big picture windows. Everyone gets cocoa and a cookie; Crown pours it into a souvenir tumbler, Premium Crown adds a surprise treat, and First Class serves it in a ceramic Polar Express mug with a treat and one tote bag per reservation. In the table and section classes you buy every seat, and each adult ticket allows one lap child under 2 free.</p>'
 '<div class="amx-trip__act">' + btn(PEX_ETIX, 'Check Polar Express seats') +
 '<a class="amx-link" href="/christmas-train-rides/north-carolina/polar-express-train-ride-bryson-city">Our Bryson City Polar Express ride page</a>'
 + ext(G + '/the-polar-express/', 'Railroad&rsquo;s Polar Express page') + '</div></div></li></ol>'
 '<h3 class="amx-h3">Every remaining departure, and which ones still had seats</h3>'
 '<p>Gold times showed a Buy Tickets button on the railroad&rsquo;s schedule on December 8, 2026 (%d departures); struck-through times were marked Sold Out. A button means at least some seats were left, not necessarily in every class. Tap a gold time to go straight to that train on Etix.</p>' % nopen
 + board +
 '<div class="gsx-pair">' + photo(P_SANTA, 1200, 800, 'Santa in a red suit hugs a girl in a white sweater while two smiling children wait their turn in a decorated coach', 'Santa makes his way down the car on the way back from the North Pole.', BD)
 + photo(P_FAM, 1200, 800, 'A big family in matching striped and plaid pajamas waves in front of a Polar Express locomotive at the Bryson City depot', 'Pajamas are welcome; closed-toe shoes are required.', BD) + '</div>'
 '<aside class="amx amx-dm" aria-label="If your night is sold out"><div class="rtt-mp-dm"><p class="rtt-mu-k">If your night is sold out</p><ol class="rtt-mp-dm__list" role="list">'
 '<li><b>Try the week after Christmas</b><span>On December 8 every Polar Express from December 31 to January 3 still showed seats, along with a few 8:20 pm trains before then.</span></li>'
 '<li><b>Call the depot</b><span>The reservations office at (800) 872-4681 can check classes the website does not show and hold a quote without payment.</span></li>'
 '<li><b>Buy only from the railroad</b><span>The railroad sells tickets only through its Etix site, Horizon Adventure Ticketing. Tickets bought from resellers may be invalid at the gate.</span></li>'
 '<li><b>Other Santa trains in reach</b><span>The <a href="/christmas-train-rides/georgia/holiday-express-blue-ridge">Blue Ridge Holiday Express</a> in Georgia (about 63 miles as the crow flies) and the <a href="/christmas-train-rides/north-carolina/jingle-bell-trolley-asheville">Jingle Bell Trolley</a> near Asheville (about 51) are the closest; our <a href="/blog/christmas-train-ride-north-carolina">North Carolina Christmas train guide</a> lists the rest.</span></li></ol></div></aside>'
 '<p class="amx-note">Departures, steam or diesel, and sold-out flags from the railroad&rsquo;s train schedule; classes, inclusions and starting prices from its Polar Express page. Both checked December 8, 2026. Prices are all-in and include the 7%% Historic Preservation Fee and the ticket fee. Seats change hands every day, so check again before you give up.</p></section>')

# ---------- 2. History ----------
def roster(rows):
    return '<dl class="amx-roster">' + ''.join('<div><dt><b>%s</b><span>%s</span></dt><dd>%s</dd></div>' % r for r in rows) + '</dl>'

story = ('<section class="rtt-mp-sec amx" id="story" aria-labelledby="gsx-story-h"><h2 id="gsx-story-h">Two streaks of rust and a right-of-way</h2>'
 '<p>The track you ride is the Murphy Branch of the Western North Carolina Railroad. Iron reached Asheville in 1880, and a year later crews started west, digging, filling and blasting a line that eventually stretched 116 miles to Murphy. It was built largely by convicts working under guard, and the hardest of it was the steep, curving grade on the west side of the Balsam Mountains and the 836-foot Cowee Tunnel through unstable rock west of Dillsboro. The self-taught engineer Capt. J. W. Wilson is the man the railroad credits with getting it done. At the top of the Balsams the line reached 3,100 feet, then the highest railroad elevation in the eastern United States.</p>'
 '<p>The worst day of the building came at the mouth of the tunnel. A raft carrying shackled convicts across the Tuckasegee capsized, and 19 men drowned; only the guard, Fleet Foster, and a convict named Anderson Drake survived. Drake pulled Foster ashore and took his wallet on the way, and when it turned up in his bag he was whipped and sent back to work in the tunnel. The dead were buried in unmarked graves on a small hill near the tunnel mouth, which is part of why riders call Cowee haunted.</p>'
 '<p>The early railroad was rough. A Chicago visitor in 1892 called it &ldquo;little more than two streaks of rust and a right-of-way&rdquo; and joked to the Chicago Tribune that the fastest train, the Asheville Cannon Ball, could make 10 miles an hour with the wind behind it. It still changed mountain life: peddlers rode in with oil lamps, factory cloth, books and pump organs, and by about 1900 six passenger trains a day ran between Asheville and Lake Junaluska and four to Murphy. The branch was busiest in the early 1940s, hauling thousands of carloads of cement and equipment up a spur from Bushnell to build Fontana Dam, along with copper ore from the mines around Copperhill, Tennessee.</p>'
 '<p>Cars won in the end. Southern Railway, which then owned the branch, ran its last passenger train on July 16, 1948, after 64 years. When freight fell off, Norfolk Southern closed the Andrews to Murphy end, and the State of North Carolina bought the track from Dillsboro to Murphy so it would not be torn up. By 1988 a group of partners had formed the Great Smoky Mountains Railway and started excursions, with cars bought from railroads around the country, and the Dillsboro to Nantahala run caught on right away. American Heritage Railways, which also owns the Durango &amp; Silverton, bought it in December 1999 and runs it today as the Great Smoky Mountains Railroad, carrying upward of 200,000 riders a year.</p>'
 + roster([
  ('1880 to 1881', 'West from Asheville', 'Rails reach Asheville; work starts on the Murphy Branch.'),
  ('1880s', 'Cowee Tunnel', 'Convict crews cut 836 feet through the mountain west of Dillsboro; 19 drown in the Tuckasegee.'),
  ('1892', '&ldquo;Two streaks of rust&rdquo;', 'A Chicago visitor mocks the line in the Chicago Tribune.'),
  ('About 1900', 'Peak passenger years', 'Six trains a day to Lake Junaluska, four to Murphy.'),
  ('Early 1940s', 'Fontana Dam', 'The branch carries the materials to build the dam by a spur from Bushnell.'),
  ('July 16, 1948', 'Last passenger train', 'Southern Railway ends 64 years of passenger service.'),
  ('After 1985', 'The state steps in', 'Norfolk Southern closes Andrews to Murphy; North Carolina buys Dillsboro to Murphy.'),
  ('1988', 'Excursions begin', 'The Great Smoky Mountains Railway starts carrying riders.'),
  ('December 1999', 'American Heritage Railways', 'AHR buys the line, now the Great Smoky Mountains Railroad.'),
 ]) + '</section>'
 '<aside class="rtt-mp-unique amx-only" aria-labelledby="only-here"><p class="rtt-mp-unique__k">Only here</p><h2 id="only-here">Where the train goes and the car cannot</h2><p>Much of the route runs through national forest with no road beside it, so the train gives a front-row view of Fontana Lake, the Nantahala Gorge, the Tuckasegee and its trestles that most visitors to the Smokies never see. The line has a film career too: it appears in The Fugitive (1993), whose wreck set still sits by the Tuckasegee line, and in My Fellow Americans, Digging to China and Forces of Nature.</p></aside>')

line = ('<section class="rtt-mp-sec amx" id="line" aria-labelledby="gsx-line-h"><h2 id="gsx-line-h">East to Dillsboro, west into the gorge</h2>'
 '<p>The railroad has 53 miles of track with two tunnels and 25 bridges, and Bryson City sits in the middle, so its two everyday trips leave in opposite directions. Old depots still stand in Dillsboro and in Andrews, a valley town in the Snowbird Mountains, but neither has departures now; every train is a round trip from Bryson City. The state owns the far end of the line past Andrews, and the railroad says it has no plans to carry passengers there.</p>'
 '<figure class="amx-prof gsx-line" aria-labelledby="gsx-line-c"><svg viewBox="0 0 440 300" role="img" aria-labelledby="gsx-line-t gsx-line-d"><title id="gsx-line-t">The Great Smoky Mountains Railroad line and its two trips from Bryson City</title>'
 '<desc id="gsx-line-d">A sketch of the line. From Bryson City in the middle, the Tuckasegee River trip runs east through Whittier and Wilmot and the Cowee Tunnel to Dillsboro, 32 miles round trip. The Nantahala Gorge trip runs west along the Little Tennessee River, crosses Fontana Lake on a trestle and climbs into the Nantahala Gorge, 44 miles round trip. The line continues west toward Andrews, where there are no departures.</desc>'
 '<path d="M14 246 L 60 222" fill="none" stroke="#231c19" stroke-width="3" stroke-dasharray="5 5"/>'
 '<path d="M230 150 C 280 168 340 132 410 82" fill="none" stroke="#b8862a" stroke-width="10" stroke-linecap="round"/>'
 '<path d="M230 150 C 200 150 175 190 145 190 S 90 214 60 222" fill="none" stroke="#1f3326" stroke-width="10" stroke-linecap="round"/>'
 '<rect x="326" y="122" width="22" height="14" rx="2" fill="#231c19"/>'
 '<g class="amx-svg-dot"><circle cx="230" cy="150" r="11"/><circle cx="410" cy="82" r="7"/><circle cx="60" cy="222" r="7"/></g>'
 '<g class="amx-svg-l gsx-svg"><text x="230" y="124" text-anchor="middle" style="font-size:19px">Bryson City</text>'
 '<text x="424" y="60" text-anchor="end" style="font-size:18px">Dillsboro</text>'
 '<text x="337" y="166" text-anchor="middle" style="font-size:16px">Cowee Tunnel</text>'
 '<text x="172" y="216" text-anchor="middle" style="font-size:16px">Fontana Lake</text>'
 '<text x="20" y="256" style="font-size:18px">Nantahala Gorge</text>'
 '<text x="420" y="220" text-anchor="end" style="font-size:16px;fill:#8a6213">East: 4 hours, 32 miles</text>'
 '<text x="20" y="286" style="font-size:16px;fill:#1f3326">West: 4.5 hours, 44 miles</text></g></svg>'
 '<figcaption id="gsx-line-c">Not to scale. Gold: the Tuckasegee River Excursion east through Whittier, Wilmot and the Cowee Tunnel to Dillsboro. Green: the Nantahala Gorge Excursion west over Fontana Lake. Dashed: the track on toward Andrews, with no passenger trains.</figcaption></figure>'
 + photo(P_FONTANA, 1200, 697, 'A passenger train crosses a long steel trestle over Fontana Lake with mist on the water and wooded hills behind', 'Crossing Fontana Lake on the way into the Nantahala Gorge.') +
 '<aside class="amx amx-dm" aria-label="Watch the windows for"><div class="rtt-mp-dm"><p class="rtt-mu-k">Watch the windows for</p><ol class="rtt-mp-dm__list" role="list">'
 '<li><b>The Fugitive wreck</b><span>The Tuckasegee trip passes the wreck set from the 1993 Harrison Ford film.</span></li>'
 '<li><b>Cowee Tunnel</b><span>836 feet of dark, with the story of the convict crew behind it.</span></li>'
 '<li><b>Paddlers in the gorge</b><span>The gorge trip lays over for an hour at the Nantahala Outdoor Center, where rafters come down the river and the Appalachian Trail crosses it.</span></li>'
 '<li><b>The seasons</b><span>Dogwood, redbud, flame azalea and mountain laurel in spring, rosebay rhododendron in summer, and red and gold hillsides in fall; the railroad counts 125 kinds of trees along the way.</span></li></ol></div></aside>'
 + photo(P_TUNNEL, 1200, 900, 'A green and white diesel locomotive numbered 777 noses out of a rough rock tunnel', 'Leaving the tunnel on the Tuckasegee line.') + '</section>')

engines = ('<section class="rtt-mp-sec amx amx-cars" id="engines" aria-labelledby="gsx-eng-h"><h2 id="gsx-eng-h">The engines</h2>'
 '<p>Most trains are pulled by diesels; steam runs on set dates, which the schedule marks in the train&rsquo;s name. If the smoke and whistle matter to you, book a date that says Steam.</p>'
 + roster([
  ('1702', 'The steam engine', 'Built in 1942 for the U.S. Army Transportation Corps during World War II, back on the GSMR schedule since July 22, 2016. Engine and tender weigh 353,540 pounds. It is out for photos before steam departures, and on some days riders are invited to help the crew turn it on the turntable.'),
  ('722', 'In the shop', 'The railroad&rsquo;s second steam engine is being rebuilt; its 722 Rebuild blog follows the work, including lifting the frame off its wheels and sending the wheels out for machining.'),
  ('GP7, GP9, GP30, GP38-3', 'The diesels', 'The everyday fleet that pulls the river trips and the diesel Polar Express nights.'),
 ]) + photo(P_STEAM, 1000, 1000, 'A black steam locomotive trailing dark smoke crosses a steel deck bridge above a river lined with trees', 'Steam on a river crossing.') + '</section>')

museum = ('<section class="rtt-mp-sec amx" id="museum" aria-labelledby="gsx-mus-h"><h2 id="gsx-mus-h">7,000 Lionel pieces on Greenlee Street</h2>'
 '<p>The railroad also runs the Smoky Mountain Trains Museum, in town at 100 Greenlee St. Its collection of about 7,000 Lionel engines, cars and accessories is built around a large operating layout, with a children&rsquo;s activity center and a toy and gift shop. The railroad calls it one of the country&rsquo;s top Lionel museums.</p>'
 '<ul class="amx-dos" role="list"><li><b>Free with a train ticket.</b> Show any train ticket for complimentary admission, a good way to fill the hour before boarding.</li>'
 '<li><b>Without a ticket</b> it is $9 for ages 12 and up, $5 for 3 to 11, and free under 3.</li>'
 '<li><b>Questions</b> go to (800) 872-4681, extension 215.</li></ul></section>')

# ---------- 3. Booking ----------
TUCK = G + '/tuckasegee-river-excursion/'
NAN = G + '/nantahala-gorge-excursion/'
rides = ('<section class="rtt-mp-sec amx amx-trips" id="rides" aria-labelledby="gsx-rides-h"><h2 id="gsx-rides-h">Riding after the holidays</h2>'
 '<p>The river trips keep running through the winter on a lighter schedule. Each one is a round trip with a layover at the far end, and the railroad asks you to park and arrive an hour before departure; boarding starts 30 minutes ahead.</p>'
 '<ol class="amx-list" role="list">'
 '<li class="amx-trip"><div class="amx-trip__n"><b>4</b><span>hours, 32 miles</span></div><div class="amx-trip__b"><h3>Tuckasegee River Excursion</h3>'
 '<p class="amx-trip__k">East to Dillsboro through Whittier, Wilmot and the Cowee Tunnel, an hour and a half each way with a layover of an hour and 20 minutes in Dillsboro. In December it leaves at 10:30 am on December 9 to 11, 16 to 18 and 26 to 31; from February 12 into March 2027 it runs at noon on select days through March 31.</p>'
 '<p class="amx-trip__fare">Regular-season diesel fares: Coach $63.13 adult, $37.45 child; Open Air Gondola $68.48 and $42.80; Coach Plus $73.83 and $48.15; Crown $93.09 and $65.27, infants $20.33 in Crown and free elsewhere. Steam days cost more.</p>'
 '<p>Dillsboro has more than fifty shops and restaurants for the layover, among them the Dogwood Crafters cooperative (since 1976), Nancy Tut&rsquo;s nine-room Christmas shop, the Dillsboro Chocolate Factory and the Innovation Station brewery on the river.</p>'
 '<div class="amx-trip__act">' + btn(TUCK, 'Tuckasegee schedule and tickets') + '</div></div></li>'
 '<li class="amx-trip"><div class="amx-trip__n"><b>44</b><span>miles to the gorge and back</span></div><div class="amx-trip__b"><h3>Nantahala Gorge Excursion</h3>'
 '<p class="amx-trip__k">West along Alarka Creek and the Little Tennessee River, over the Fontana Trestle and up the Nantahala River into its gorge, about four and a half hours with an hour at the Nantahala Outdoor Center. Winter dates are noon diesel trains on January 16, 17, 23 and 30 and February 6, 2027; the main season returns in spring.</p>'
 '<p class="amx-trip__fare">Regular diesel fares: Coach $63.72 adult, $47.52 child; Open Air Gondola $69.12 and $52.92; Coach Plus $74.52 and $58.32; Crown $93.96 and $65.88. First Class with a served meal $123.12 and Premium Open Air Gondola $106.92, both 21 and over only. Steam, October and peak days cost more.</p>'
 '<div class="amx-trip__act">' + btn(NAN, 'Gorge schedule and tickets', False) + '</div></div></li>'
 '<li class="amx-trip"><div class="amx-trip__n"><b>15</b><span>people in your own caboose</span></div><div class="amx-trip__b"><h3>Private caboose</h3>'
 '<p class="amx-trip__k">A restored caboose for up to 15 on either river trip, with heat, a private bathroom, the cupola, open platforms at each end, a cheese and cracker platter and 15 bottled Cokes.</p>'
 '<p class="amx-trip__fare">$850 behind a diesel or $1,025 behind steam for most of the year ($950 and $1,105 in October). By phone only.</p>'
 '<p>It is the one place on the train you may bring your own food and drink in a basket or cooler (no alcohol), which makes it the railroad&rsquo;s birthday party option.</p>'
 '<div class="amx-trip__act">' + ext(G + '/private-caboose-party/', 'Caboose details') + '</div></div></li>'
 '<li class="amx-trip"><div class="amx-trip__n"><b>7</b><span>years or 60 lb for rafting</span></div><div class="amx-trip__b"><h3>Train plus an adventure</h3>'
 '<p class="amx-trip__k">April to October packages pair the train with something outdoors: Raft &amp; Rail, Rail &amp; Trail with a waterfall jeep tour, the KidZip and Tarzan zip line trains, and a Stonebrook Lodge stay.</p>'
 '<p class="amx-trip__fare">From $138.42 adult and $120.06 child for the KidZip Train up to $188.42 and $170.06 for the Tarzan Train; Raft &amp; Rail and Rail &amp; Trail start at $150.22 and $131.86.</p>'
 '<p>Rafting riders must be at least 7 years old or 60 pounds, a North Carolina Forest Service rule, and sit in the open cars.</p>'
 '<div class="amx-trip__act">' + ext(G + '/packages/', 'All packages') + '</div></div></li></ol>'
 '<p class="amx-note">Fares are the railroad&rsquo;s all-in prices including the Historic Preservation Fee, from its trip and package pages; December and winter dates from its train schedule. Checked December 8, 2026. The railroad notes that motive power, equipment and schedules can change; it guarantees the class you buy.</p></section>')

cars = ('<section class="rtt-mp-sec amx" id="cars" aria-labelledby="gsx-cars-h"><h2 id="gsx-cars-h">Seats from gondola to table</h2>'
 '<p>The coaches date from as early as 1920, and the open cars were rebuilt from retired baggage cars and flatcars. Seating is assigned in every class, and you pick your seats while booking.</p>'
 '<div class="amx-tbl" role="region" aria-label="Cars and what they are like" tabindex="0"><table><thead><tr><th scope="col">Car</th><th scope="col">Heat</th><th scope="col">A/C</th><th scope="col">Food</th><th scope="col">What it is like</th></tr></thead><tbody>'
 '<tr><th scope="row">Open Air Gondola</th><td>No</td><td>No</td><td>Box lunch</td><td>Long padded benches facing out, half walls and a roof. Best for photos; a GSMR fleece blanket can be added for cool mornings.</td></tr>'
 '<tr><th scope="row">Coach</th><td>Yes</td><td>No</td><td>Box lunch</td><td>Vintage enclosed coaches with windows that open and ceiling fans.</td></tr>'
 '<tr><th scope="row">Coach Plus</th><td>Ask</td><td>No</td><td>Box lunch</td><td>Wood interiors and booths around tables for four, made for families.</td></tr>'
 '<tr><th scope="row">Crown</th><td>Yes</td><td>Yes</td><td>Box lunch</td><td>Plush seats and big fixed picture windows; a water and snack included, beer and wine for sale.</td></tr>'
 '<tr><th scope="row">First Class</th><td>Yes</td><td>Yes</td><td>Meal</td><td>Dining tables, an attendant, a meal and a refillable souvenir mug. Usually 21 and over; families with children on select spring and summer dates.</td></tr>'
 '</tbody></table></div>'
 '<div class="gsx-pair">' + photo(P_GON, 1200, 800, 'Rows of red padded benches facing outward along the open side of a gondola car', 'An open air gondola, seats facing the view.')
 + photo(P_COACH, 1200, 800, 'Red upholstered seats in rows down a wood-paneled vintage coach with brass luggage racks', 'A vintage coach with windows that open.') + '</div>'
 '<p class="amx-note">Coolers and picnic baskets are not allowed except in the caboose. A concessions car sells hot dogs, snacks, sodas, beer, wine and coffee; boxed lunches, including a cheese pizza and applesauce kids&rsquo; meal on the railroad&rsquo;s menu, are ordered when you book.</p></section>')

year = ('<section class="rtt-mp-sec amx amx-year" id="year" aria-labelledby="gsx-yr-h"><h2 id="gsx-yr-h">The GSMR calendar</h2>'
 '<ul class="amx-cal" role="list">'
 '<li><b>Jan</b><span>Nantahala Gorge diesel trains on a few Saturdays (and January 17).</span></li>'
 '<li><b>Feb</b><span>Valentine Train February 12 and 13, 2027; Tuckasegee trips return February 12.</span></li>'
 '<li><b>Mar</b><span>Uncorked wine train March 6, Spirits on the Rail March 13, Bunny Hopper Express March 26 and 27.</span></li>'
 '<li><b>Apr to Oct</b><span>Both river trips, steam days, and the raft, zip line and jeep packages.</span></li>'
 '<li><b>Summer</b><span>Day Out With Thomas at the Jackson County Fairgrounds in Whittier (in 2026, July 23 to 26 and July 30 to August 2) and the Fourth of July Freedom Train.</span></li>'
 '<li><b>Fall</b><span>The leaf-color trips, when the October fare column applies, plus the Carolina Moonshine Experience (May 15 to October 31 in 2026).</span></li>'
 '<li><b>Nov to Jan</b><span>The Polar Express, November 6 to January 3 this season.</span></li></ul>'
 '<p class="amx-note">2027 dates from the railroad&rsquo;s tickets page and train schedule on December 8, 2026. Day Out With Thomas and the 2027 Polar Express had not been announced.</p>'
 '<form class="amx-alert" id="ticket-alerts" novalidate aria-labelledby="gsx-al-h"><h3 id="gsx-al-h">Hear when Bryson City opens booking</h3><p>Tick the trains you are waiting on. We send one short note when tickets go on sale and nothing more.</p>'
 '<fieldset><legend class="rtt-sr">Trains to hear about</legend>'
 '<label><input type="checkbox" name="s" value="pex-2027" checked><span>The Polar Express 2027</span></label>'
 '<label><input type="checkbox" name="s" value="thomas-2027"><span>Day Out With Thomas 2027</span></label>'
 '<label><input type="checkbox" name="s" value="bunny-2027"><span>Bunny Hopper Express</span></label>'
 '<label><input type="checkbox" name="s" value="steam-2027"><span>2027 steam days</span></label></fieldset>'
 '<div class="amx-alert__row"><label class="rtt-sr" for="amx-email">Your email</label><input id="amx-email" type="email" autocomplete="email" inputmode="email" placeholder="you@example.com" required><button type="submit" class="amx-btn amx-btn--go"><span>Send me a note</span></button></div>'
 '<p class="amx-alert__err" role="alert"></p><p class="amx-alert__fine">Run by Rally Takes the Train, a family site, not by the railroad. Your address stays with us, and each email carries an unsubscribe link. <a href="/privacy">Privacy policy</a></p><p class="amx-alert__ok" role="status" hidden></p></form></section>')
NAMES = {'pex-2027': 'The Polar Express 2027', 'thomas-2027': 'Day Out With Thomas 2027', 'bunny-2027': 'Bunny Hopper Express', 'steam-2027': '2027 steam days'}

# ---------- 4. kids, before ----------
kids = ('<section class="rtt-mp-sec amx" id="kids" aria-labelledby="gsx-kids-h"><h2 id="gsx-kids-h">Which Smokies train for which child</h2>'
 '<p>The river trips are four hours or more, a long stretch for a toddler. The short themed trains are the ones built for little kids: The Polar Express at an hour and a quarter, and Day Out With Thomas in summer, a ride behind Thomas plus music, lawn games and food trucks. Note that Thomas is held at the Jackson County Fairgrounds, 271 Clearwood Dr., Whittier, not at the Bryson City depot.</p>'
 '<ul class="amx-age" role="list">'
 '<li><b>Under 2</b><span>Free in Coach on the Polar Express but they need their own seat; in table classes one lap baby rides free per adult ticket.</span></li>'
 '<li><b>2 to 5</b><span>The Polar Express, ideally the 5 pm train, or Thomas in summer. Pajamas are fine.</span></li>'
 '<li><b>6 to 9</b><span>The Tuckasegee trip: a tunnel, a movie wreck and a Dillsboro fudge stop, in four hours.</span></li>'
 '<li><b>10 and up</b><span>The gorge trip in an open gondola, or a raft or zip line package from age 7 or 60 pounds.</span></li></ul>'
 '<p>Child fares cover ages 2 to 12; 13 and up pay adult prices. From May 1 to September 30 the railroad has run a Kids Ride Free offer on select diesel trips in Coach or Open Air, and First Class opens to families on select spring and summer dates.</p>'
 + photo(P_WIN, 1920, 1280, 'A small boy in plaid pajamas looks out the window of a decorated coach, with Polar Express mugs on the table beside him', 'Watching for the North Pole.', BD) + '</section>')

panel = ('<div class="rtt-mp-panel amx-glance"><div class="rtt-route-facts rtt-mp-glance"><p class="rtt-route-facts__k">Great Smoky Mountains Railroad at a glance</p><dl>'
 '<dt>Boards at</dt><dd>The Bryson City depot; park at 45 Mitchell St., across the street</dd>'
 '<dt>Christmas</dt><dd>The Polar Express, November 6, 2026 to January 3, 2027, about 75 minutes, from $33.52 a child in Coach</dd>'
 '<dt>River trips</dt><dd>Tuckasegee River (4 hours) and Nantahala Gorge (4.5 hours), from about $63 an adult in Coach</dd>'
 '<dt>Steam</dt><dd>No. 1702 on scheduled steam days, May 22 to December 31 in 2026</dd>'
 '<dt>Museum</dt><dd>Smoky Mountain Trains, 100 Greenlee St., free with a train ticket</dd>'
 '<dt>Owner</dt><dd>American Heritage Railways</dd>'
 '<dt>Accessibility</dt><dd>One open gondola with a wheelchair lift and an accessible restroom; golf cart help to board. Call ahead.</dd></dl>'
 '<p class="rtt-mp-checked">Schedules, fares and policies as the railroad posts them, checked December 8, 2026. Confirm before you go.</p>'
 '<ul class="rtt-mp-hl" role="list"><li>53 miles of mountain track</li><li>Two tunnels and 25 bridges</li><li>836-foot Cowee Tunnel</li><li>Steam engine No. 1702</li><li>The Polar Express</li><li>Lionel museum entry included</li></ul></div>'
 '<div class="rtt-mp-contact" id="contact"><p class="rtt-mu-k">Contact and directions</p><ul class="rtt-mp-contact__list">'
 '<li><span>Parking and depot</span><a href="https://www.google.com/maps/search/?api=1&amp;query=45%20Mitchell%20St%2C%20Bryson%20City%2C%20NC%2028713" target="_blank" rel="noopener">45 Mitchell St., Bryson City, NC 28713<span class="rtt-sr">(opens in a new tab)</span></a></li>'
 '<li><span>Reservations</span><a href="tel:+18008724681">(800) 872-4681</a></li>'
 '<li><span>Groups of 20+</span><a href="tel:+18008724681">(800) 872-4681, option 3</a></li>'
 '<li><span>Website</span><a href="https://gsmr.com/" target="_blank" rel="noopener">gsmr.com<span class="rtt-sr">(opens in a new tab)</span></a></li></ul>'
 + acts + '</div></div>')

before = ('<section class="rtt-mp-sec amx" id="before" aria-labelledby="gsx-bf-h"><h2 id="gsx-bf-h">Mitchell Street, weather and the fine print</h2>'
 '<p>The depot is on Everett Street in downtown Bryson City and the railroad&rsquo;s lot is across the street at 45 Mitchell St. From US 74 take exit 67, follow Veterans Blvd. to Main St., turn left on Everett and left again on Mitchell; parking is on the right. The railroad lists drive times of about 1 hour 10 minutes from Asheville, 1 hour 40 from Gatlinburg over the mountains, 2 hours 35 from Knoxville and 3 hours 20 from north Atlanta.</p>'
 '<ul class="amx-dos" role="list">'
 '<li><b>Parking</b> in the lot is all day and already charged to your reservation; RVs pay $16 cash. Street parking in town is limited to two hours, shorter than any trip.</li>'
 '<li><b>Arrive an hour early.</b> Tickets are emailed and shown on your phone; boarding starts 30 minutes before departure, and the Polar Express asks for the same hour.</li>'
 '<li><b>Winter weather does not stop the trains.</b> No refunds are made for weather or road closures. US 441 through the national park closes in snow and wind, and I-40 at the Tennessee line has been running on limited lanes; check nps.gov or call (865) 436-1200 before you drive.</li>'
 '<li><b>Refunds.</b> River trips: cancel up to 5 days ahead for a refund less $14 an adult and $7 a child. Polar Express: cancel up to 60 days ahead, less $12 a seat in table classes and $7 in Coach; after that it is non-refundable. Moving to another date the same year is $7 a ticket.</li>'
 '<li><b>Shoes.</b> Wear closed-toe, rubber-soled shoes; sandals, heels and flip flops are not allowed between moving cars.</li>'
 '<li><b>Pets</b> are not allowed on board; trained service dogs are, with a call ahead.</li>'
 '<li><b>No alcohol</b> on The Polar Express or its grounds. On regular trips the concessions car sells beer and wine, and First Class guests may bring one unopened bottle of wine for a $25 corking fee.</li>'
 '<li><b>Allergies.</b> The Polar Express cookie can be swapped for a gluten, nut and dairy free one; the cocoa contains milk.</li>'
 '<li><b>Discounts.</b> Groups of 20 or more save on most trips, and tour buses park free with a seat for the driver. Residents of Jackson, Swain, Graham, Haywood and Macon counties get a Tarheel fare of $29 an adult and $18 a child in Coach, Monday to Thursday outside October, on diesel trips. Front-line workers get 10% off. Gift cards also work at the Durango &amp; Silverton and Branson Scenic Railway.</li></ul>'
 + panel + '</section>')

share = ('<aside class="amx amx-share gsx-share" aria-labelledby="amx-share-h" data-ke-skip><div><h2 id="amx-share-h">Going with grandparents or friends?</h2><p>Send them the open Polar Express times, the car guide and the Mitchell Street parking notes.</p><div class="amx-share__b">'
 '<button type="button" class="amx-btn amx-btn--go" data-amx-share="native" hidden>Share</button><button type="button" class="amx-btn" data-amx-share="copy">Copy link</button>'
 + ''.join('<a class="amx-chip" data-amx-share="%s" data-ke-skip data-no-rbo%s href="#">%s</a>' % (k, '' if k in ('sms', 'email') else ' target="_blank" rel="noopener"', n)
           for k, n in [('sms', 'Text'), ('whatsapp', 'WhatsApp'), ('facebook', 'Facebook'), ('pinterest', 'Pinterest'), ('email', 'Email'), ('x', 'X'), ('threads', 'Threads'), ('bluesky', 'Bluesky'), ('reddit', 'Reddit')]) +
 '</div></div></aside>')

def S(href, label): return '<li><a href="%s" target="_blank" rel="noopener">%s<span class="rtt-sr"> (opens in a new tab)</span></a></li>' % (href, label)
src = ('<details class="rtt-post__box rtt-mu-src"><summary class="rtt-post__box-k">Sources</summary><ul>'
 + S(G + '/', 'Great Smoky Mountains Railroad official website')
 + S(G + '/the-polar-express/', 'The Polar Express Train Ride')
 + S(G + '/train-schedule/', 'Train schedule')
 + S(G + '/tickets/', 'Tickets')
 + S(TUCK, 'Tuckasegee River Excursion')
 + S(NAN, 'Nantahala Gorge Excursion')
 + S(G + '/history/', 'History')
 + S(G + '/about/', 'About us')
 + S(G + '/museum/', 'Smoky Mountain Trains Museum')
 + S(G + '/722-rebuild/', '722 Rebuild blog')
 + S(G + '/faq/', 'Frequently asked questions')
 + S(G + '/directions/', 'Map and directions')
 + S(G + '/weather/', 'Weather and road closures')
 + S(G + '/hot-deals/', 'Hot deals')
 + S(G + '/groups/', 'Groups')
 + S(G + '/packages/', 'Packages')
 + S('https://www.facebook.com/GreatSmokyMountainsRailroad', 'Great Smoky Mountains Railroad on Facebook')
 + S('https://www.instagram.com/greatsmokymtnsrr/', 'Great Smoky Mountains Railroad on Instagram')
 + S('https://www.youtube.com/@GreatSmokyMtnsRR', 'Great Smoky Mountains Railroad on YouTube')
 + '</ul><p>Schedules, fares, policies and history from the railroad&rsquo;s own pages, checked December 8, 2026. Polar Express photos by bdesignphoto and other photos courtesy of the Great Smoky Mountains Railroad. Our first version of this page, from October 19, 2026, also drew on Wikipedia.</p></details>')

# ---------- FAQ ----------
faqs = [
 ('How much are Great Smoky Mountains Railroad tickets?', 'Checked December 8, 2026, all-in: the Tuckasegee River trip starts at $63.13 for an adult and $37.45 for a child in Coach on a regular diesel day, and the Nantahala Gorge trip at $63.72 and $47.52. Crown runs about $93 an adult, First Class with a meal $123.12 (21 and over). Steam, October and peak days cost more. The Polar Express starts at $33.52 for a child and $50.85 for an adult in Coach.'),
 ('How much are Polar Express tickets in Bryson City?', 'Starting prices per seat: Coach $50.85 for ages 13 and up and $33.52 for ages 2 to 12, babies under 2 $0 but in their own seat; Crown $57.50; Premium Crown $66.16; First Class $71.94. Crown and the table classes are sold by the whole section or table. Steam nights reach $92.45 a seat and Christmas Eve $115.28.'),
 ('Is the Bryson City Polar Express sold out?', 'Mostly. On December 8, 2026 the schedule showed Sold Out on every train from December 10 to 13, 17 to 27, and on Christmas Eve. Seats still showed on December 9 (5 and 8:20 pm), December 14 to 16 (some times), the 8:20 pm trains December 28 to 30, and every train from December 31 to January 3.'),
 ('Is the Polar Express in Bryson City a steam train?', 'On some nights. The schedule marks December 11 to 26 and New Year&rsquo;s Eve as steam nights behind the railroad&rsquo;s steam engine, and the rest of the season as diesel nights, which are priced lower.'),
 ('How long is the Polar Express ride at the Great Smoky Mountains Railroad?', 'About an hour and 15 minutes round trip from the Bryson City depot. The railroad asks you to arrive an hour before departure to park and check in, so plan on about two and a half hours in all.'),
 ('What is the Great Smoky Mountains Railroad schedule for December 2026?', 'The Polar Express runs most evenings at 5, 6:40 and 8:20 pm, with extra Saturday, Sunday and pre-Christmas afternoon trains, through January 3, 2027, and not on Christmas Day. The Tuckasegee River Excursion runs at 10:30 am on December 9 to 11, 16 to 18 and 26 to 31.'),
 ('Where does the Great Smoky Mountains Railroad depart from?', 'Every train is a round trip from the historic depot on Everett Street in Bryson City. Park across the street at 45 Mitchell St., Bryson City, NC 28713, the address to put in your GPS. There are no departures from Dillsboro or Andrews.'),
 ('Where do you park for the Bryson City train?', 'In the railroad&rsquo;s all-day lot at 45 Mitchell St., across from the depot. Parking is already included in your reservation; RVs pay $16 cash. Street parking in town has a two-hour limit, too short for any trip.'),
 ('What is the Great Smoky Mountains Railroad phone number?', 'Call (800) 872-4681 for reservations. Group sales for 20 or more are option 3, and the Smoky Mountain Trains Museum is extension 215.'),
 ('How long is the Great Smoky Mountains Railroad train ride?', 'The Tuckasegee River Excursion is about four hours and 32 miles round trip with a layover of an hour and 20 minutes in Dillsboro. The Nantahala Gorge Excursion is about four and a half hours and 44 miles with an hour at the Nantahala Outdoor Center. The Polar Express is about 75 minutes.'),
 ('Is there a train from Dillsboro?', 'Not anymore. The old Dillsboro depot still stands but has no departures; the Tuckasegee River Excursion from Bryson City stops in Dillsboro for its layover and then returns.'),
 ('Is there a train ride near Cherokee, NC?', 'Yes, this one. The Bryson City depot is about 20 minutes from Cherokee by the railroad&rsquo;s drive-time table.'),
 ('Does the Great Smoky Mountains Railroad run steam trains?', 'Yes, on scheduled steam days behind No. 1702, built in 1942 for the U.S. Army. In 2026 steam days ran from May 22 to December 31, including Polar Express steam nights. A second steam engine, No. 722, is being rebuilt.'),
 ('What is the Smoky Mountain Trains Museum?', 'The railroad&rsquo;s Lionel museum at 100 Greenlee St. in Bryson City, with about 7,000 Lionel engines, cars and accessories, an operating layout, a children&rsquo;s activity center and a toy shop. Admission is free with a train ticket, otherwise $9 for 12 and up and $5 for ages 3 to 11.'),
 ('Is the Great Smoky Mountains Railroad good for kids?', 'Yes, with the right trip. The Polar Express and Day Out With Thomas are short and built for small children; the four-hour river trips suit school-age kids better, who tend to love the tunnel, the movie wreck and the open gondolas. Child fares cover ages 2 to 12.'),
 ('Is the Great Smoky Mountains Railroad wheelchair accessible?', 'Partly. One open air gondola has a hydraulic lift and a wheelchair accessible restroom, and golf carts help riders who cannot walk far. Special event trains may not include the lift car, so call (800) 872-4681 before booking.'),
 ('Do the trains run in snow?', 'Yes. The railroad runs every train in winter weather and does not refund for weather or road closures. If the Highway Patrol closes I-40 or US 74, call reservations; rescheduling is available for a small fee.'),
 ('Are there discounts at the Great Smoky Mountains Railroad?', 'Groups of 20 or more get group rates on most trips, local residents of five western North Carolina counties get a Tarheel fare in Coach on diesel trips Monday to Thursday outside October, and front-line workers get 10% off. Some deals are phone only. The railroad does not publish coupon codes.'),
 ('Can you bring food on the train?', 'Not coolers or picnic baskets, except in a private caboose. Order a boxed lunch when you book, buy snacks in the concessions car, or book First Class for a served meal.'),
 ('What train rides are near the Great Smoky Mountains Railroad?', 'The Dollywood Express in Pigeon Forge is about 24 miles away as the crow flies, the Three Rivers Rambler in Knoxville about 44 and the Craggy Mountain Line near Asheville about 50. For Christmas, the Blue Ridge Scenic Railway&rsquo;s Holiday Express in Georgia is about 63 miles away.'),
]
faq_html = '<div class="rtt-post__faq">' + ''.join('<details id="faq-%d"><summary>%s</summary><p>%s</p></details>' % (i + 1, q, a) for i, (q, a) in enumerate(faqs)) + '</div>'
nf = len(faqs)
faq = '<h2 id="faq">Great Smoky Mountains Railroad: <em>%d questions riders ask</em></h2>' % nf + faq_html
route = '<nav class="rtt-route-crumb" aria-label="Back"><a href="/museums/train-museums-north-carolina">Back to train museums in North Carolina</a></nav>'

# ---------- structured data ----------
def plain(s):
    s = re.sub(r'<[^>]+>', '', s)
    for k, v in (('&rsquo;', '’'), ('&ldquo;', '“'), ('&rdquo;', '”'), ('&amp;', '&'), ('&trade;', '™')): s = s.replace(k, v)
    return s
g = ld['@graph']
OP = PU + '#operator'
def offer(name, price, url):
    return {'@type': 'Offer', 'name': name, 'price': '%.2f' % price, 'priceCurrency': 'USD', 'url': url}
IMG = [UP + P_WIN, UP + P_FONTANA, UP + P_TUNNEL]
ADDR = {'@type': 'PostalAddress', 'streetAddress': '45 Mitchell St', 'addressLocality': 'Bryson City', 'addressRegion': 'NC', 'postalCode': '28713', 'addressCountry': 'US'}
for x in g:
    t = x.get('@type')
    if t == 'FAQPage':
        x['mainEntity'] = [{'@type': 'Question', '@id': PU + '#faq-%d' % (i + 1), 'name': plain(q), 'acceptedAnswer': {'@type': 'Answer', 'text': plain(a)}} for i, (q, a) in enumerate(faqs)]
    elif x.get('@id') == PU + '#museum':
        x['description'] = plain(re.search(r'<p class="rtt-post__lede">(.*?)</p>', top).group(1))
        x['address'] = ADDR
        x['priceRange'] = '$33.52 to $188.42'
        x['telephone'] = '+1-800-872-4681'
        x['openingHoursSpecification'] = [
            {'@type': 'OpeningHoursSpecification', 'name': 'The Polar Express evening departures', 'dayOfWeek': ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'], 'opens': '17:00', 'closes': '21:35', 'validFrom': '2026-11-06', 'validThrough': '2027-01-03'},
            {'@type': 'OpeningHoursSpecification', 'name': 'Tuckasegee River Excursion, December dates', 'dayOfWeek': ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'], 'opens': '10:30', 'closes': '14:30', 'validFrom': '2026-12-09', 'validThrough': '2026-12-31'}]
        x['amenityFeature'] = [{'@type': 'LocationFeatureSpecification', 'name': n, 'value': v} for n, v in [
            ('Train rides', True), ('Parking', 'All-day lot at 45 Mitchell St, included in reservations'), ('Restrooms on board', True),
            ('Wheelchair lift', 'One open air gondola; call ahead'), ('Model train museum', 'Smoky Mountain Trains, free with a train ticket')]]
        x['additionalProperty'] = [{'@type': 'PropertyValue', 'name': n, 'value': v} for n, v in [
            ('Owner', 'American Heritage Railways'),
            ('Track', '53 miles, two tunnels, 25 bridges'),
            ('The Polar Express 2026', 'November 6, 2026 to January 3, 2027, about 75 minutes; Coach from $33.52 child and $50.85 adult, Crown from $57.50, Premium Crown from $66.16, First Class from $71.94 per seat'),
            ('Tuckasegee River Excursion fares', 'Coach $63.13 adult, $37.45 child (regular diesel); about 4 hours, 32 miles'),
            ('Nantahala Gorge Excursion fares', 'Coach $63.72 adult, $47.52 child (regular diesel); about 4.5 hours, 44 miles'),
            ('Smoky Mountain Trains Museum', 'Free with a train ticket; otherwise $9 ages 12+, $5 ages 3 to 11')]]
        x['image'] = IMG
    elif x.get('@id') == OP:
        x['name'] = 'Great Smoky Mountains Railroad'
        x['alternateName'] = 'GSMR'
        x['parentOrganization'] = {'@type': 'Organization', 'name': 'American Heritage Railways'}
    elif t == 'WebPage':
        x['dateModified'] = '2026-12-08'; x['lastReviewed'] = '2026-12-08'
    elif t == 'BlogPosting':
        x['dateModified'] = '2026-12-08'
assert any(x.get('@id') == PU + '#museum' and 'priceRange' in x for x in g)
g.append({'@type': 'TouristTrip', '@id': PU + '#polar-express', 'name': 'THE POLAR EXPRESS Train Ride at Great Smoky Mountains Railroad',
          'description': 'A 75-minute round trip from the Bryson City depot to the North Pole with hot chocolate, a treat, the story read aloud and a silver sleigh bell from Santa for every child. November 6, 2026 to January 3, 2027; steam on most nights from December 11 to 26 and on December 31.',
          'provider': {'@id': OP}, 'touristType': 'Families with young children', 'image': UP + P_WIN,
          'offers': [offer('Coach child 2 to 12', 33.52, PEX_ETIX), offer('Coach adult 13+', 50.85, PEX_ETIX), offer('Crown seat', 57.50, PEX_ETIX), offer('Premium Crown seat', 66.16, PEX_ETIX), offer('First Class seat', 71.94, PEX_ETIX)]})
g.append({'@type': 'TouristTrip', '@id': PU + '#tuckasegee', 'name': 'Tuckasegee River Excursion', 'description': 'Four-hour, 32-mile round trip from Bryson City through the Cowee Tunnel to Dillsboro with a layover of an hour and 20 minutes.',
          'provider': {'@id': OP}, 'touristType': 'Families', 'offers': [offer('Coach adult', 63.13, TUCK), offer('Coach child', 37.45, TUCK), offer('Crown adult', 93.09, TUCK)]})
g.append({'@type': 'TouristTrip', '@id': PU + '#nantahala', 'name': 'Nantahala Gorge Excursion', 'description': 'Four-and-a-half-hour, 44-mile round trip from Bryson City across Fontana Lake into the Nantahala Gorge with an hour at the Nantahala Outdoor Center.',
          'provider': {'@id': OP}, 'touristType': 'Families', 'offers': [offer('Coach adult', 63.72, NAN), offer('Coach child', 47.52, NAN), offer('First Class, 21 and over', 123.12, NAN)]})
assert not any(x.get('@type') == 'Event' for x in g)
ldj = '<script type="application/ld+json">' + json.dumps(ld, ensure_ascii=False).replace('</', '<\\/') + '</script>'

# ---------- css / js ----------
css = amx_css.replace('</style>',
 '.rtt-post.rtt-post.amx-page .amx-tbl td:last-child{white-space:normal;min-width:200px}'
 '.amx-share.gsx-share{grid-template-columns:1fr!important}'
 '.rtt-post.rtt-post.amx-page .amx-ph img{width:100%;height:auto}'
 '.rtt-post.rtt-post.amx-page .gsx-pair{display:grid;grid-template-columns:1fr 1fr;gap:14px}'
 '@media(max-width:640px){.rtt-post.rtt-post.amx-page .gsx-pair{grid-template-columns:1fr}}'
 '.rtt-post.rtt-post.amx-page .gsx-board>li>b{min-width:118px;display:flex;flex-direction:column}'
 '.rtt-post.rtt-post.amx-page .gsx-board>li>b em{font-style:normal;font-weight:600;font-size:12px;letter-spacing:.04em;text-transform:uppercase;color:#6b5f58}'
 '.rtt-post.rtt-post.amx-page .gsx-board>li.gsx-d--steam>b em,.rtt-post.rtt-post.amx-page .gsx-board>li.gsx-d--eve>b em{color:#8c1005}'
 '.rtt-post.rtt-post.amx-page .gsx-board>li>span{display:flex;flex-wrap:wrap;gap:6px;align-items:center}'
 '.rtt-post.rtt-post.amx-page .gsx-t{display:inline-block;padding:3px 9px;border-radius:999px;font:700 14px/1.4 "Nunito",sans-serif;border:1.5px solid #d9cfc4;color:#8a7f78;text-decoration:line-through}'
 '.rtt-post.rtt-post.amx-page a.gsx-t--open{background:#b8862a;border-color:#b8862a;color:#fff!important;text-decoration:none!important}'
 '.rtt-post.rtt-post.amx-page a.gsx-t--open:hover{background:#8c1005;border-color:#8c1005}'
 '.rtt-post.rtt-post.amx-page .gsx-t--hold{text-decoration:none;font-style:italic}'
 '.rtt-post.rtt-post.amx-page .gsx-line svg{max-width:600px;margin:0 auto;display:block}'
 '</style>')
js = amx_js
js = re.sub(r'NAMES=\{[^}]*\}', lambda m: 'NAMES=' + json.dumps(NAMES, ensure_ascii=False), js, count=1)
old_ut = 'var U="https://www.rallytakesthetrain.com/museums/arkansas-and-missouri-railroad-springdale",T="Arkansas & Missouri Railroad: train rides from Springdale and Van Buren, cars and fares"'
assert old_ut in js
js = js.replace(old_ut, 'var U="%s",T="Great Smoky Mountains Railroad, Bryson City: Polar Express nights with seats, river trips and fares"' % PU)
for a_, b_ in [('museum:"arkansas-missouri"', 'museum:"great-smoky-mountains-railroad"'), ('item_id:"arkansas-missouri"', 'item_id:"great-smoky-mountains-railroad"'),
               ('city:"Springdale"', 'city:"Bryson City"'), ('b.set("city","Springdale")', 'b.set("city","Bryson City")'),
               ('state:"Arkansas"', 'state:"North Carolina"'), ('b.set("state","Arkansas")', 'b.set("state","North Carolina")'),
               ('b.set("gate_version","amx-1")', 'b.set("gate_version","gsmr-bryson-amx-1")'),
               ('b.set("ride_id","ar-springdale")', 'b.set("ride_id","nc-brysoncity")'), ('ride:"ar-springdale"', 'ride:"nc-brysoncity"'),
               ('b.set("railroad","Arkansas & Missouri Railroad")', 'b.set("railroad","Great Smoky Mountains Railroad")'), ('b.set("town","Springdale")', 'b.set("town","Bryson City")'),
               ('"Pick at least one trip."', '"Tick at least one train."'), ('"The trips, cars and fares for the A&M train: "', '"Bryson City Polar Express times, river trips and parking: "'),
               ('if(window.__amx)return;window.__amx=1;', 'if(window.__gsx)return;window.__gsx=1;')]:
    assert a_ in js, a_
    js = js.replace(a_, b_)
for bad in ('arkansas', 'Arkansas', 'Springdale', 'A&M', 'ar-springdale', '"amx-1"'):
    assert bad not in js, bad

body = (top +
 '<div class="rtt-post rtt-mu-page rtt-mp amx-page rtt-mp-adult">' + toc + xmas + story + line + engines + museum + rides + cars + year + kids + before + near + share
 + '</div>\n<div class="rtt-post rtt-mu-page rtt-mp amx-page amx-tail rtt-mp-adult">' + more + claim + src + faq + route + ldj + '</div>'
 + amx_font + css + js + '\n' + rep_css + '\n<!-- rtt-crosslinks -->\n' + xl_style + xl + '\n')
assert body.count('<details id="faq-') == nf
txt = re.sub(r'<script[\s\S]*?</script>|<style[\s\S]*?</style>', '', body)
for bad in ('—', '–', '&mdash;', '&ndash;', 'agical', 'rtt-s1', 'rtt-mp-rally', 'amazon.com', 'Buy on Amazon', 'coloring', 'barnesandnoble'):
    assert bad not in txt, bad
vis = re.sub(r'<[^>]+>', '', txt.replace('<!--', ''))
assert '!' not in vis, re.findall(r'.{30}!.{10}', vis)
open(W + 'body.html', 'w').write(body)
print('ok', len(body), 'faq', nf, 'open', nopen)
