# Bluegrass Railroad Museum (Versailles KY), Dec 8 2026 (agent T): A&M (amx) design, RULE MINUS ONE / ZERO / ONE.
# Original: no kids mode, not Museum Verified. Kept: crumb, badges, highlights, glance/contact panel, passport + share row,
# Don't miss, Only here, nearby, more links, claim, sources, crosslinks, every true fact.
# Removed: flip book, Bring Rally along, coloring box, Amazon.
import json, re, html as H, os
D = os.path.dirname(os.path.abspath(__file__))
R = lambda f: open(os.path.join(D, f)).read()
ORIG = R('orig.html')
SLUG = 'bluegrass-railroad-museum-versailles-kentucky'
U = 'https://www.rallytakesthetrain.com/museums/' + SLUG
SR = '<span class="rtt-sr"> (opens in a new tab)</span>'
S = 'https://www.bluegrassrailroad.com'
RIDE = '/christmas-train-rides/kentucky/santas-holiday-express-versailles'
TAGS = 'asn=fhdn&amp;asn-ref=rallytakesthetrain-usd&amp;ref=rallytakesthetrain-usd'
fh = lambda pk, extra='', co='bluegrassrailroadmuseum': f'https://fareharbor.com/embeds/book/{co}/items/{pk}/{extra}?full-items=yes&amp;flow=no&amp;{TAGS}'
FHALL = f'https://fareharbor.com/embeds/book/bluegrassrailroadmuseum/?full-items=yes&amp;{TAGS}'
SANTA = 749781
SLOTS = [('Saturday, December 12', '11:00 am', 2134133190), ('Saturday, December 12', '2:00 pm', 2134133191), ('Sunday, December 13', '2:00 pm', 2134133199)]
WX = lambda i, w=1600: f'https://static.wixstatic.com/media/{i}/v1/fit/w_{w},h_{w},q_85/x.jpg'
P_7738 = WX('33a0c8_6074a0bd1567413193b559c3d9ff4d06~mv2.jpg')
P_PATH = WX('33a0c8_6d00b44ddef345e69cc18bee0081cbe3~mv2.jpg')
P_CAB = WX('33a0c8_b14fe110628c4ac1a280aee560104912~mv2.jpg')
P_PAIR = WX('33a0c8_e57a8b1d5b3b4a5f999b5753f1a627c9~mv2.jpg')
P_203 = WX('33a0c8_e5202278abb0498caadb53c457f782de~mv2.jpg')
P_LS = WX('33a0c8_ccd8770483ae4adca6b73be2400f6b2f~mv2.jpg')
P_TEL = WX('33a0c8_9ed2c90a5028408b921b66995a4bbe4f~mv2.jpeg')
P_COACH = WX('33a0c8_02904e5066f540609657cbb7c6e241fb~mv2.jpg')
P_SANTA = 'https://cdn.filestackcontent.com/RCTnHgM6RjG7u1XlxNSL'
CREDIT = 'Photo: Bluegrass Railroad Museum.'
fhb = lambda u, label, k, cls='amx-btn amx-btn--go': f'<a class="{cls}" href="{u}" target="_blank" rel="noopener sponsored" data-ke-skip data-no-rbo data-amx-book="{k}">{label}{SR}</a>'
bk = lambda u, label, k, cls='amx-btn': f'<a class="{cls}" href="{u}" target="_blank" rel="noopener" data-ke-skip data-no-rbo data-amx-book="{k}">{label}{SR}</a>'
al = lambda k, label='Email me when 2027 dates are out', cls='amx-btn': f'<button type="button" class="{cls}" data-amx-alert="{k}">{label}</button>'
ext = lambda u, t, cls='amx-link': f'<a class="{cls}" href="{u}" target="_blank" rel="noopener">{t}{SR}</a>'
def xtrip(n, unit, h, k, body, act, cls='amx-trip'):
    return f'<li class="{cls}"><div class="amx-trip__n"><b>{n}</b><span>{unit}</span></div><div class="amx-trip__b"><h3>{h}</h3><p class="amx-trip__k">{k}</p>{body}<div class="amx-trip__act">{act}</div></div></li>'
def fig(src, alt, cap, w, h, credit=CREDIT):
    return (f'<figure class="amx-ph"><img src="{src}" alt="{alt}" width="{w}" height="{h}" loading="lazy" decoding="async">'
            f'<figcaption>{cap} <span>{credit}</span></figcaption></figure>')

# ---------------------------------------------------------------- head (kept pieces from the original top)
crumb = re.search(r'<nav class="rtt-mp-crumb"[\s\S]*?</nav>', ORIG).group(0)
row = re.search(r'<p class="rtt-mp-row">[\s\S]*?</p>', ORIG).group(0)
assert 'rtt-mu-pass' in row
badges = re.search(r'<p class="rtt-mu-badges">[\s\S]*?</p>', ORIG).group(0)
st = re.search(r'<span class="rtt-mu-tag rtt-mp-status">[\s\S]*?</span>', badges).group(0)
badges = badges.replace(st, '<span class="rtt-mu-tag rtt-mp-status">Santa trains waitlist only through December 13; Saturday excursions return in spring</span>')
hl = re.search(r'<ul class="rtt-mp-hl"[\s\S]*?</ul>', ORIG).group(0)
head = (f'<div class="rtt-post rtt-mu-page rtt-mp" id="rtt-mp-{SLUG}" data-slug="{SLUG}" data-st="KY">\n' + crumb
 + '<p class="rtt-post__meta"><span>Versailles, Kentucky &middot; Updated December 8, 2026 &middot; 15 min read</span></p>'
 + badges
 + '<p class="rtt-post__lede">Fifty years ago a club of model railroaders in central Kentucky decided their layouts were not enough. The Bluegrass Railroad Museum they founded now owns the last five and a half miles of the 1880s Louisville Southern, and every weekend train runs from a county park in Versailles past Thoroughbred pastures and down through limestone cuts to the Kentucky River at Young&rsquo;s High Bridge. In December Santa rides it too, and those seats go first.</p>'
 + hl + row + '</div>\n')

# ---------------------------------------------------------------- 1. Christmas
board = ('<div class="amx-tbl bgr-board"><table><caption class="rtt-sr">Santa&rsquo;s Holiday Express departures left in 2026 and their status on December 8, 2026</caption>'
 '<thead><tr><th scope="col">Day</th><th scope="col">Train</th><th scope="col">On December 8</th></tr></thead><tbody>'
 + ''.join(f'<tr><th scope="row">{d}</th><td>{t}</td><td>Full, waitlist open <a class="amx-link" href="{fh(SANTA, f"availability/{pk}/book/")}" target="_blank" rel="noopener sponsored" data-ke-skip data-no-rbo data-amx-book="santa-wait">Join it{SR}</a></td></tr>' for d, t, pk in SLOTS)
 + '</tbody></table></div>')
xmas = ('<section class="rtt-mp-sec amx amx-trips" id="christmas" aria-labelledby="bgr-xmas-h"><h2 id="bgr-xmas-h">Santa&rsquo;s Holiday Express ends on a waitlist</h2>'
 '<p>The museum&rsquo;s Christmas train starts the way a small-town Santa visit should: the special guest rolls in to the Woodford County Park station by train and climbs aboard with the families. Then the consist heads west through ordinary Kentucky farmland, cattle and fields of corn, soybeans and tobacco, and across two Thoroughbred horse farms where mares and foals are often out in the paddocks. Past the farms the line drops through deep limestone cuts to the palisades above the Kentucky River. Nobody gets off down there in December; the train turns for home.</p>'
 '<p>On the way, Santa works the aisles with Frosty, the Grinch and a few elves, so every child gets to hand over a list and pose for the yearly photo. Conductors and car hosts start the carols. Candy canes go to every rider before Santa waves goodbye, and back at the station there is a cup of hot chocolate for the drive home. Plan on about 90 minutes from whistle to whistle.</p>'
 + fig(P_SANTA, 'Santa in a red suit waving from the back platform of a red caboose beside a silver passenger car', 'Santa arrives by train, riding the back of a red caboose into the station.', 1284, 675, 'Photo: Bluegrass Railroad Museum, via its FareHarbor booking page.')
 + '<ol class="amx-list" role="list">'
 + xtrip('90', 'minutes, out and back', f'<a href="{RIDE}">Santa&rsquo;s Holiday Express</a>', '2026 runs: Saturdays November 28, December 5 and 12 at 11:00 am and 2:00 pm, Sunday trains in December &middot; 175 Beasley Road, Versailles',
   '<p>Tickets are sold by class and by age, and seating inside your class is open, so whoever boards first picks the window. Under 2 sit on a lap. Each ticket covers the ride, the visits from Santa and his friends, carols, a candy cane and the hot chocolate afterward.</p>'
   '<p class="amx-trip__fare">2026 fares as the booking page listed them before the sell-out: Coach $20 ages 12 and up, $18 ages 2 to 11; First Class $25 and $23.</p>',
   fhb(fh(SANTA, 'calendar/2026/12/'), 'See the waitlist calendar', 'santa') + f'<a class="amx-link" href="{RIDE}">Our Versailles Santa train guide</a>', 'amx-trip amx-trip--xmas')
 + '</ol>'
 '<h3 class="amx-h3">Three trains left, all spoken for</h3>' + board
 + '<p class="amx-note">On December 8 the museum&rsquo;s FareHarbor calendar still listed three Santa departures and marked all three sold out, each with its own waitlist. Earlier 2026 dates have already run. Tickets cannot be refunded, but the museum accepts reschedules with 24 hours&rsquo; notice, which is how waitlist seats tend to open up.</p>'
 '<h3 class="amx-h3">Vinyl bench or plush recliner</h3>'
 '<ul class="amx-age bgr-cars" role="list">'
 '<li><b>Coach</b><span>Antique commuter coaches with vinyl bench seats, warmed in winter by propane heaters. The museum&rsquo;s own advice is jackets, blankets and layers, especially here. Service animals may ride only in Coach.</span></li>'
 '<li><b>First Class</b><span>Former long-distance cars with individual padded reclining seats, heated in winter and air conditioned in summer. The hallway through these cars winds, so most wheelchairs cannot pass.</span></li></ul>'
 '<ul class="amx-dos" role="list">'
 '<li><b>No restrooms ride along.</b> Use the museum&rsquo;s before boarding; the accessible restrooms have changing stations in both the men&rsquo;s and women&rsquo;s rooms.</li>'
 f'<li><b>Santa with seats still open, 42 miles west.</b> On December 8 the <a href="/museums/my-old-kentucky-dinner-train-bardstown">My Old Kentucky Dinner Train</a> in Bardstown had room on its stationary Santa Streamliner, an hour aboard a parked dining car, on December 10, 17 and 22 at 6 pm. {fhb(fh(721306, "calendar/2026/12/", "kydinnertrain"), "Check the Santa Streamliner", "streamliner", "amx-link")}</li>'
 f'<li><b>Brunch with Santa in New Haven.</b> The <a href="/museums/kentucky-railway-museum-new-haven">Kentucky Railway Museum</a>, about 53 miles southwest, still had space on its Sunday brunch train for December 13 and 20, leaving at 9:45 am. <a href="/christmas-train-rides/kentucky/brunch-with-santa-new-haven">Our guide to it</a> &middot; {fhb(fh(439788, "calendar/2026/12/", "kyrail"), "Check brunch seats", "brunch", "amx-link")}</li>'
 '<li><b>Next December, move early.</b> Tickets usually go on sale two to three months before each departure, members get early access to special event tickets, and the museum warns that these trains sell out. ' + al('christmas-2027', 'Email me when 2027 Santa dates post', 'amx-link') + '</li>'
 '<li><b>More of a Kentucky December.</b> Tree lightings and Santa visits close by are on <a href="/christmas-events/lexington-ky">our Lexington Christmas events page</a> and <a href="/christmas-events/frankfort-ky">the Frankfort one</a>, and every Santa train in the state is in <a href="/blog/christmas-train-ride-kentucky">Kentucky Christmas train rides</a>.</li></ul>'
 '<p class="amx-note">Ride details, car descriptions, the no-refund rule and arrival advice from the museum&rsquo;s Santa page, its FareHarbor listing and its Plan Your Visit page; seat status from FareHarbor. All checked December 8, 2026.</p></section>')

# ---------------------------------------------------------------- 2. History
ERAS = [('1976', 'A club incorporates', 'Members of the Bluegrass Railroad Club, a model railroad group, form a nonprofit museum to save full-size equipment.'),
        ('1979', 'First diesels', 'The first locomotives arrive from regional railroads, among them an early Louisville &amp; Nashville unit headed for retirement.'),
        ('1983', 'A home in the park', 'An agreement with Woodford County gives the museum 9.5 acres in Woodford County Park, still its base.'),
        ('1986', 'The right of way', 'The museum buys the overgrown Louisville Southern corridor from Versailles to the Kentucky River at Tyrone.'),
        ('1987', 'First riders to the gorge', 'After volunteers clear, grade and relay the track, the first public excursion runs all the way to the river.'),
        ('1990s', 'Cars from three railroads', 'L&amp;N, Seaboard and U.S. Army equipment joins; coaches from the 1920s and 1930s go into excursion service.'),
        ('2014', 'No. 7738 returns', 'Illinois Central Gulf GP8 No. 7738 finishes an 18-month volunteer overhaul in orange and white.'),
        ('2026', 'Hobo Class and year fifty', 'An open-air car behind the locomotive joins Coach and First Class as the museum marks 50 years of volunteers.')]
SVG = ('<figure class="amx-prof bgr-prof" aria-labelledby="bgr-prof-c"><svg viewBox="0 0 720 220" role="img" aria-labelledby="bgr-prof-t bgr-prof-d"><title id="bgr-prof-t">The Louisville Southern line from Versailles to Tyrone</title>'
 '<desc id="bgr-prof-d">A side view of the museum&rsquo;s 5.5 miles. The track leaves Woodford County Park on the level Bluegrass upland, crosses horse farm country about 10 minutes out, dips into wooded limestone creek bottoms around 25 minutes out, and drops to the rim of the Kentucky River gorge near Young&rsquo;s High Bridge at Tyrone, about 45 minutes out, where the locomotive runs around the train for the trip back.</desc>'
 '<defs><linearGradient id="bgr-g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2f4a35" stop-opacity=".28"/><stop offset="1" stop-color="#2f4a35" stop-opacity="0"/></linearGradient></defs>'
 '<path d="M30 70 C 140 70 220 72 300 82 S 420 104 470 120 C 520 136 560 140 610 142 L 640 142 L 640 196 L 30 196 Z" fill="url(#bgr-g)"/>'
 '<path d="M30 70 C 140 70 220 72 300 82 S 420 104 470 120 C 520 136 560 140 610 142 L 640 142" fill="none" stroke="#231c19" stroke-width="3"/>'
 '<path d="M640 142 L 650 150 L 650 206" fill="none" stroke="#231c19" stroke-width="2" stroke-dasharray="4 4"/>'
 '<path d="M652 206 C 670 200 690 212 712 204" fill="none" stroke="#1f3326" stroke-width="3"/>'
 '<path d="M655 150 L 712 150" stroke="#8c1005" stroke-width="4"/><g stroke="#8c1005" stroke-width="2"><path d="M664 150v56M684 150v56M704 150v56"/></g>'
 '<g class="amx-svg-dot"><circle cx="30" cy="70" r="7"/><circle cx="190" cy="71" r="5"/><circle cx="400" cy="100" r="5"/><circle cx="636" cy="142" r="7"/></g>'
 '<g class="amx-svg-l"><text x="30" y="52" text-anchor="start">Woodford County Park</text><text x="190" y="98" text-anchor="middle">Horse farms</text>'
 '<text x="400" y="128" text-anchor="middle">Limestone cuts</text><text x="636" y="124" text-anchor="end">Tyrone run-around</text><text x="712" y="222" text-anchor="end">High Bridge</text><text x="630" y="214" text-anchor="end">Kentucky River</text></g>'
 '<g class="amx-svg-trip"><text x="30" y="92" text-anchor="start">0 min</text><text x="190" y="116" text-anchor="middle">10 min</text><text x="400" y="146" text-anchor="middle">25 min</text><text x="600" y="164" text-anchor="end">45 min</text></g></svg>'
 '<figcaption id="bgr-prof-c">Not to scale. Minutes are the museum&rsquo;s own timings from departure; the train pauses at the gorge, then backs the same 5.5 miles to Versailles.</figcaption></figure>')
story = ('<section class="rtt-mp-sec amx" id="story" aria-labelledby="bgr-story-h"><h2 id="bgr-story-h">From HO layouts to a full-size right of way</h2>'
 '<p>The museum was born in a hobby room. The Bluegrass Railroad Club was a central Kentucky model railroad group, and in 1976 some of its members incorporated a nonprofit with a bigger aim: preserve real locomotives and cars, and let the public ride them. There was no paid staff and no permanent yard. Volunteers spent weekend after weekend searching sidings and rail yards around the region for equipment about to be scrapped, and in 1979 the first diesels came home, including an early Louisville &amp; Nashville unit that its owner was ready to retire.</p>'
 '<p>Five founders are still named on the museum&rsquo;s history page. Boone B. Baldwin was a charter member and the first president. David Drake (1940 to 2025), one of the original incorporators, negotiated the Woodford County Park agreement and oversaw the purchase of the railroad itself. Marion F. Eldridge (1926 to 2016) spent more than 42 years working for the L&amp;N, the Seaboard and CSX, retiring on September 5, 1986, and his train films and photographs have appeared on DVDs, in books and in railroad magazines. Dr. Wesley F. Ross went on to lead the Kentucky Chapter of the National Railway Historical Society, and Jack Reilly Jr. has logged 30 years at the throttle, more excursion miles than any other engineer in the museum&rsquo;s history.</p>'
 '<h3 class="amx-h3">The Louisville Southern&rsquo;s last five and a half miles</h3>'
 '<p>The track the trains use was built in the 1880s by the Louisville Southern Railroad to tie the Bluegrass interior to the Kentucky River; the museum says the route has carried Louisville Southern traffic since 1888. When the volunteers bought the 5.5-mile corridor in 1986 it was overgrown and its future was anything but certain. They spent years clearing brush, regrading and relaying rail, and in 1987 the first public excursion ran all the way to the river. Kentucky&rsquo;s tourism office dates the museum&rsquo;s running on this line, West Versailles to Tyrone, to 1986. Today the station in the park sits where the museum says the line once ended at Versailles, a passenger stop since the 1880s.</p>'
 + SVG +
 '<h3 class="amx-h3">A bridge built to look down on a river</h3>'
 '<p>At the far end of the line stands Young&rsquo;s High Bridge, completed in 1889. Kentucky&rsquo;s tourism office calls it the only cantilever-style railroad bridge east of the Rocky Mountains, and the museum calls it the highest railroad bridge in America in its day. Its height depends on whom you ask: the museum&rsquo;s route page gives 268 feet above the water, while its visitor page and Woodford County&rsquo;s tourism office say 283 feet, on a span 1,659 feet long. The museum&rsquo;s trains do not cross it. They stop on the rim of the gorge, where riders look down on the river, across to the Wild Turkey Distillery on the far bank and out along the bridge, which today also hosts Vertigo Bungee.</p>'
 '<dl class="amx-roster bgr-era">' + ''.join(f'<div><dt><b>{y}</b><span>{n}</span></dt><dd>{t}</dd></div>' for y, n, t in ERAS) + '</dl>'
 + fig(P_7738, 'Orange and white Illinois Central Gulf diesel No. 7738 on the line in Versailles under a blue sky, an open-air passenger car coupled behind it', 'GP8 No. 7738, back in Illinois Central Gulf colors since its 2014 overhaul, with the open-air car right behind the cab.', 1600, 1068)
 + '<p>The museum&rsquo;s stated creed is that history makes the most sense from aboard a moving train, with the whistle calling and the countryside rolling by, not from behind glass. Alongside the hardware, the volunteers try to keep the stories and the craft of Kentucky&rsquo;s railroaders alive.</p>'
 '</section>'
 + re.search(r'<aside class="rtt-mp-unique rtt-rv"[\s\S]*?</aside>', ORIG).group(0).replace('rtt-mp-unique rtt-rv', 'rtt-mp-unique amx-only'))

dm = re.search(r'<div class="rtt-mp-dm">[\s\S]*?</ol></div>', ORIG).group(0)
ROSTER = [('GP8 No. 7738', 'Illinois Central Gulf, rebuilt from EMD power', 'Main excursion engine; 18-month volunteer overhaul finished in 2014.'),
          ('Coach No. 203', 'Budd, 1939, for the Atlantic Coast Line', 'Stainless steel car built for the Champion between New York and Miami; interior still very original.'),
          ('Caboose No. 81526', 'Monon shops, Lafayette, Indiana, 1956', 'One of only eight wide-vision cabooses the Monon built; later L&amp;N, Seaboard System and Clinchfield.'),
          ('Dining car No. 2716', 'L&amp;N &ldquo;Duncan Tavern,&rdquo; 1941 heavyweight', 'In the shop for new windows, estimated at $16,000, before interior work.'),
          ('Alco MRS-1', 'Switcher', 'Being returned to running order; new lifters went in and it fired up in May.'),
          ('GM&amp;O milk car', 'Gulf, Mobile &amp; Ohio', 'Bodywork finished, waiting on cooler weather for paint.'),
          ('Army boxcars and flats', 'Four WWII-era Army Transportation Corps cars', 'From Fort Knox area surplus in the 1980s, still in olive drab.')]
museum = ('<section class="rtt-mp-sec amx" id="museum" aria-labelledby="bgr-yard-h"><h2 id="bgr-yard-h">What waits on the Woodford County Park sidings</h2>'
 '<p>The museum covers 9.5 acres of the park, with more equipment stored at its Tyrone facility at the far end of the line. Nothing here is roped off in a hall: the collection sits outdoors on working track, and anyone can walk it for free, every day, from sunrise to sunset. The count, by the museum&rsquo;s tally, is six diesel locomotives (three running, three on display, EMD and Alco power from the Norfolk &amp; Western, the Illinois Central and Kentucky industrial lines), four cabooses including an L&amp;N bay window, more than ten passenger cars from the 1920s to the 1950s including a railway post office car, fifteen or more freight and work cars, and four U.S. Army cars.</p>'
 '<dl class="amx-roster bgr-roster">' + ''.join(f'<div><dt><b>{a}</b><span>{b}</span></dt><dd>{c}</dd></div>' for a, b, c in ROSTER) + '</dl>'
 + fig(P_203, 'Close view along the fluted stainless steel side of passenger car 203, its number on a blue plate', 'Coach 203, built by Budd in 1939 for the Atlantic Coast Line&rsquo;s Champion.', 1600, 1067)
 + '<p>Indoors, the exhibits follow Kentucky&rsquo;s place in the national rail network from the Civil War era to the diesel takeover of the 1950s: a large map of every line that once ran in the state, a steam-to-diesel gallery with EMD and Alco sales material, railroads in wartime Kentucky (Union supply lines, then Fort Knox and Camp Breckinridge), oral histories from engineers, brakemen and station agents, and rotating prints from an archive the museum puts at more than 3,000 photographs. Look for the dining car china, a real conductor&rsquo;s uniform, original stone sills from the 1831 Lexington &amp; Ohio, Kentucky&rsquo;s first railroad, and a telegraph set that still clicks. There are model train layouts and a gift shop, and a children&rsquo;s railroad room with a working layout, a conductor dress-up corner and signal-block puzzles.</p>'
 + fig(P_TEL, 'A recreated station agent&rsquo;s office with a roll-top desk, telegraph keys, a wall clock and framed railroad photographs', 'The agent&rsquo;s corner, where visitors tap out Morse code on a working telegraph.', 1600, 1200)
 + '<aside class="amx amx-dm" aria-label="Don&rsquo;t miss at the Bluegrass Railroad Museum">' + dm + '</aside>'
 '<p>The restoration shop runs all year with volunteer machinists, welders, painters and carpenters. On most Saturday mornings, 9 am to noon, you can walk up, watch the work and talk to the people doing it.</p></section>')

# ---------------------------------------------------------------- 3. Other rides and fares
trips = ('<section class="rtt-mp-sec amx amx-trips" id="rides" aria-labelledby="bgr-rides-h"><h2 id="bgr-rides-h">Saturday trains and pumpkins</h2>'
 '<p>Outside December the museum runs one kind of trip, the scenic excursion to the gorge, and dresses it up for the seasons. Every ride starts at the park station, follows the old Louisville Southern west, pauses at the river overlook while the locomotive runs around the train, and rolls back the same way, so you see everything twice in different light. A conductor narrates the line&rsquo;s history as you go.</p>'
 '<ol class="amx-list" role="list">'
 + xtrip('11', 'miles round trip', 'Scenic excursion to the Kentucky River', 'Saturdays in season; in 2026 through September 26 at 11 am and 2 pm &middot; about 90 minutes',
   '<p>Ten minutes out you are among white board fences and grazing Thoroughbreds; at 25 minutes the line drops into wooded creek hollows between tobacco, corn and soybean fields; at about 45 minutes the gorge opens up below. The museum suggests having a camera ready at the overlook for close locomotive photos and the river view. Snacks and drinks are sold on most departures, and you may bring your own snacks and non-alcoholic drinks.</p>'
   '<p class="amx-trip__fare">$18 ages 13 and up, $10 ages 3 to 12, under 3 free on a lap; members ride regular excursions free. Indoor exhibits included.</p>',
   fhb(FHALL, 'See what is on sale', 'excursion') + al('excursion', 'Email me when 2027 Saturdays open', 'amx-link'))
 + xtrip('5', 'October Saturdays in 2026', 'Pumpkin Patch trains', 'October 3, 10, 17, 24 and 31 in 2026',
   '<p>The fall special that opens the museum&rsquo;s event season, with the gorge at its most colorful. For Halloween 2026 the museum also announced a costumed Halloween train on its blog. Event trains are priced separately from regular runs.</p>',
   al('pumpkin', 'Email me when pumpkin trains go on sale'))
 + xtrip('2', 'family holidays each spring', 'Mother&rsquo;s Day and Father&rsquo;s Day trains', 'May and June',
   '<p>Themed excursions for the two parents&rsquo; holidays, part of the museum&rsquo;s special event list alongside the pumpkin and Santa trains.</p>',
   al('holidays', 'Email me about the spring specials'))
 + '</ol>'
 + fig(P_CAB, 'A blue passenger car with white chevron stripes on its end leading a string of coaches out of green woods past a trackside signal', 'On the way back from Tyrone the train runs with its blue-chevroned end car in front.', 1600, 1067)
 + '<h3 class="amx-h3">Hobo, Coach or First Class</h3>'
 '<div class="amx-tbl bgr-cls"><table><caption class="rtt-sr">The three kinds of car on Bluegrass Railroad Museum trains</caption><thead><tr><th scope="col">Car</th><th scope="col">What you sit in</th><th scope="col">Good to know</th></tr></thead><tbody>'
 '<tr><th scope="row">Hobo Class</th><td>An open-air car right behind the locomotive, with a carport-style roof</td><td>New in 2026; reached by stairs, so not for wheelchairs</td></tr>'
 '<tr><th scope="row">Coach</th><td>Antique commuter coaches, vinyl benches, windows that open in warm weather</td><td>Service animals ride here; propane heat in winter</td></tr>'
 '<tr><th scope="row">First Class</th><td>Former long-distance cars with padded recliners</td><td>Heated and air conditioned; narrow, winding hallway</td></tr>'
 '</tbody></table></div>'
 '<h3 class="amx-h3">Fares for a regular run</h3>'
 '<p>A regular excursion ticket is $18 for ages 13 and up and $10 for ages 3 to 12, and children under 3 ride free on a lap. Every ticket includes the indoor exhibits, and the grounds cost nothing. The museum says special event trains are priced on their own and usually run a little higher for adults, and that parties of 15 or more can ask for a group discount. Membership starts at $35 a year and brings free regular rides plus early access to event tickets. Weekday charters for 30 or more people can be booked 30 days ahead for schools, companies, reunions and scout troops; call (859) 873-2476 for a price.</p></section>')

SEASONS = [('christmas-2027', 'Santa&rsquo;s Holiday Express 2027', True), ('excursion', 'Saturday excursions from spring 2027', False), ('pumpkin', 'Pumpkin Patch trains', False), ('holidays', 'Mother&rsquo;s Day and Father&rsquo;s Day trains', False)]
NAMES = {'christmas-2027': 'Versailles Santa Holiday Express 2027', 'santa': 'Versailles Santa Holiday Express 2026', 'santa-wait': 'Versailles Santa waitlist 2026',
         'streamliner': 'Bardstown Santa Streamliner 2026', 'brunch': 'New Haven Brunch with Santa 2026',
         'excursion': 'Bluegrass Railroad Museum excursions 2027', 'pumpkin': 'Versailles Pumpkin Patch trains 2027', 'holidays': 'Versailles Mother and Father Day trains 2027'}
year = ('<section class="rtt-mp-sec amx amx-year" id="year" aria-labelledby="bgr-year-h"><h2 id="bgr-year-h">The Versailles year and seat alerts</h2>'
 '<ul class="amx-cal" role="list"><li><b>Winter</b><span>No regular trains; the grounds stay open daily for a free walk among the engines.</span></li>'
 '<li><b>April to September</b><span>Saturday excursions to the gorge, plus Mother&rsquo;s Day and Father&rsquo;s Day trains.</span></li>'
 '<li><b>October</b><span>Pumpkin Patch trains every Saturday and a Halloween run.</span></li>'
 '<li><b>Late November and December</b><span>Santa&rsquo;s Holiday Express on weekends; tickets usually appear two to three months ahead.</span></li></ul>'
 '<form class="amx-alert" id="ticket-alerts" novalidate aria-labelledby="bgr-alert-h"><h3 id="bgr-alert-h">Get a nudge before Versailles seats go</h3><p>Pick the trains you care about. We send one short email when each goes on sale, which matters most for Santa.</p>'
 '<fieldset><legend class="rtt-sr">Trains to hear about</legend>' + ''.join(f'<label><input type="checkbox" name="s" value="{k}"{" checked" if c else ""}><span>{l}</span></label>' for k, l, c in SEASONS) + '</fieldset>'
 '<div class="amx-alert__row"><label class="rtt-sr" for="amx-email">Your email</label><input id="amx-email" type="email" autocomplete="email" inputmode="email" placeholder="you@example.com" required><button type="submit" class="amx-btn amx-btn--go"><span>Tell me when</span></button></div>'
 '<p class="amx-alert__err" role="alert"></p><p class="amx-alert__fine">Sent by Rally Takes the Train, not by the museum, and only about the trains you picked. Unsubscribe with one click. <a href="/privacy">Privacy policy</a></p><p class="amx-alert__ok" role="status" hidden></p></form></section>')

# ---------------------------------------------------------------- 4. Kids, before, people, nearby, share
kids = ('<section class="rtt-mp-sec amx" id="kids" aria-labelledby="bgr-kids-h"><h2 id="bgr-kids-h">Which Versailles ride suits which child</h2>'
 '<ul class="amx-age" role="list"><li><b>Babies and toddlers</b><span>Under 3 ride regular excursions free on a lap (under 2 on Santa trains). Strollers fold into the coach vestibule, and a free stroll among the engines on a no-train day is a fine first outing.</span></li>'
 '<li><b>Ages 3 to 6</b><span>Santa&rsquo;s Holiday Express or a Pumpkin Patch Saturday, a turn in the conductor dress-up corner and the model layouts. Watch the locomotive couple on before departure.</span></li>'
 '<li><b>Ages 7 to 12</b><span>Hobo Class behind the engine, the run-around at Tyrone, and sending Morse code on the working telegraph.</span></li>'
 '<li><b>Teens and grown rail fans</b><span>Saturday morning in the restoration shop, the 1939 Budd coach and the Monon caboose, and the river overlook with a long lens.</span></li></ul>'
 '<p>School groups get the best version of all this. Programs are built for anything from kindergarten field trips to adult history talks; students can use the telegraph and handle 1831 stone sills, and in grades 4 to 12 a volunteer engineer helps them climb into a first-generation diesel cab and explains the controls. Teachers have called it one of the most memorable field trips they offer. Book through the museum&rsquo;s education page.</p></section>')

panel = ORIG[ORIG.index('<div class="rtt-mp-panel">'):ORIG.index('<p class="rtt-mp-row">')]
assert panel.count('<div') == panel.count('</div>')
for a, b in [('<div class="rtt-mp-panel">', '<div class="rtt-mp-panel amx-glance">'),
             ('<dd>Museum Saturdays (posted as 9:30 am to 5 pm on one page, 10 am to 4 pm on another); Sundays on excursion days; grounds open daily</dd>', '<dd>Museum building Saturdays (Plan Your Visit page: 9:30 am to 5 pm; other pages: 10 am to 4 pm) and Sundays on excursion days; closed weekdays and major holidays; grounds open daily, sunrise to sunset</dd>'),
             ('<dd>Grounds free; indoor exhibits included with a train ticket; train fares posted at booking</dd>', '<dd>Grounds free; indoor exhibits included with a train ticket; regular excursion $18 ages 13 and up, $10 ages 3 to 12, under 3 free</dd>'),
             ('<dd>Scenic excursions every weekend April to September, about 90 minutes and 11 miles round trip; special event trains in fall and winter</dd>', '<dd>Saturday excursions April to September (11 am and 2 pm in 2026), about 90 minutes and 11 miles round trip; Pumpkin Patch trains in October, Santa trains in late November and December</dd>'),
             ('checked October 19, 2026. Confirm before you go.', 'checked December 8, 2026. Confirm before you go.')]:
    assert a in panel, a
    panel = panel.replace(a, b, 1)
before = ('<section class="rtt-mp-sec amx" id="before" aria-labelledby="bgr-before-h"><h2 id="bgr-before-h">Turning onto Beasley Road</h2>'
 '<ul class="amx-dos" role="list">'
 '<li><b>From Lexington,</b> about 15 miles and 20 minutes: take US 60 west into Versailles and through downtown, turn left on US 62 west (Midway Road), then right on Beasley Road; the entrance is on the left inside Woodford County Park. From Louisville it is about 50 miles, 55 minutes, by I-64 east to the US 60 exit; from Frankfort, about 14 miles on US 60 east.</li>'
 '<li><b>Parking is free</b> in a paved lot joined to the museum entrance and the boarding platform by a paved path with no stairs on the main route; on busy days overflow parking spreads into the park.</li>'
 '<li><b>Timing.</b> Boarding starts 30 minutes before departure. For special event trains or a big party, the museum suggests 45 minutes, which leaves time for tickets, restrooms and the model layouts.</li>'
 '<li><b>Wheelchairs.</b> Coaches take standard chairs up to 24 inches wide, but the accessible coach is not in every train, so send the museum a message before you book; oversize chairs will not clear the 26-inch doors. Call (859) 873-2476 for any access need, sensory ones included. Certified service animals are welcome.</li>'
 '<li><b>Rain or shine.</b> If the museum cancels for severe weather or a mechanical problem, ticket holders get an email and a full refund or a free move to another date. Otherwise there are no refunds, only reschedules with 24 hours&rsquo; notice.</li>'
 '<li><b>Shoes and a picnic.</b> This is a working railroad, so wear closed-toe shoes. The county park keeps a covered picnic pavilion you can reserve through its rental office at Falling Springs.</li>'
 '<li><b>Make a day of it.</b> Downtown Versailles is about 2 miles away, with Ricardo&rsquo;s in an 1855 railroad depot; Woodford Reserve Distillery is about 7 miles, Keeneland about 12 and the Kentucky Horse Park about 18. The Nostalgia Station Toy &amp; Train Museum fills a 1911 L&amp;N passenger station in Versailles.</li></ul>'
 + panel + '</section>')
people = ('<section class="rtt-mp-sec amx" id="help" aria-labelledby="bgr-help-h"><h2 id="bgr-help-h">Fifty years of volunteer hands</h2>'
 '<p>There is no paid crew. The people who restore the locomotives also run them, staff the exhibits, sell the tickets and teach the school groups; the museum marked 50 years of volunteers in 2026. Newcomers need no experience, only enthusiasm, and can join the shop, the train crews, the museum desk or the event planners. Riding a train helps too, as do a membership, a dollar in the donation box at the free museum, or a gift through the website. The contact form lets you pick volunteering, donations or group visits, and phone messages are returned within 48 hours. Kids who collect stamps can also pick up a Bluegrass Train Experience passport here, Kentucky Tourism&rsquo;s trail of 13 train attractions, and earn a sticker toward bandanas, pins and magnets.</p></section>')

near = re.search(r'<section class="rtt-mp-sec rtt-rv" aria-labelledby="nearby">[\s\S]*?</section>', ORIG).group(0)
share = (f'<aside class="amx amx-share" aria-labelledby="bgr-share-h" data-ke-skip><img src="{P_PAIR}" alt="A small red switcher and orange diesel No. 7738 side by side on parallel tracks under trees" width="1600" height="898" loading="lazy" decoding="async"><div><h2 id="bgr-share-h">Planning Versailles with family?</h2><p>Pass along the Santa waitlist, the Saturday fares and the drive in one link.</p><div class="amx-share__b"><button type="button" class="amx-btn amx-btn--go" data-amx-share="native" hidden>Share</button><button type="button" class="amx-btn" data-amx-share="copy">Copy link</button>'
 + ''.join(f'<a class="amx-chip" data-amx-share="{k}" data-ke-skip data-no-rbo{"" if k in ("sms", "email") else " target=" + chr(34) + "_blank" + chr(34) + " rel=" + chr(34) + "noopener" + chr(34)} href="#">{l}</a>' for k, l in [("sms", "Text"), ("whatsapp", "WhatsApp"), ("facebook", "Facebook"), ("pinterest", "Pinterest"), ("email", "Email"), ("x", "X"), ("threads", "Threads"), ("bluesky", "Bluesky"), ("reddit", "Reddit")])
 + '</div></div></aside>')

more = re.search(r'<div class="rtt-route-more">[\s\S]*?</div>', ORIG).group(0)
claim = re.search(r'<div class="rtt-post__box rtt-post__box--sky rtt-mp-claim">[\s\S]*?</div>', ORIG).group(0)
x0 = ORIG.index('<!-- rtt-crosslinks -->'); x1 = ORIG.index('<!-- /rtt-crosslinks -->') + len('<!-- /rtt-crosslinks -->')
xl = ORIG[x0:x1]
src = re.search(r'<details class="rtt-post__box rtt-mu-src">[\s\S]*?</details>', ORIG).group(0)
src = src.replace('</ul>', ''.join(f'<li><a href="{u}" target="_blank" rel="noopener{" sponsored" if "fareharbor" in u else ""}"{" data-ke-skip data-no-rbo" if "fareharbor" in u else ""}>{t}{SR}</a></li>' for u, t in [
    (S + '/santas-holiday-express', 'Bluegrass Railroad Museum: Santa&rsquo;s Holiday Express'), (S + '/history', 'Bluegrass Railroad Museum: Our History'),
    (S + '/train-excursions', 'Bluegrass Railroad Museum: Train Excursions and route'), (S + '/plan-your-visit', 'Bluegrass Railroad Museum: Plan Your Visit, hours, fares and access'),
    (S + '/museum-collection', 'Bluegrass Railroad Museum: The Museum and collection'),
    (S + '/post/august-2026-updates-new-hobo-class-a-fresh-website-and-fall-on-the-horizon', 'Bluegrass Railroad Museum: August 2026 update (Hobo Class, 2026 dates)'),
    ('https://fareharbor.com/embeds/book/bluegrassrailroadmuseum/items/749781/?full-items=yes&amp;flow=no&amp;' + TAGS, 'FareHarbor listing and calendar for Santa&rsquo;s Holiday Express'),
    ('https://visitwoodford.com/bluegrass-train-experience/', 'Visit Woodford: Bluegrass Train Experience')]) + '</ul>', 1)
OLD = 'Everything on this page comes from the museum&rsquo;s own website and social pages and, for history, Wikipedia, checked October 19, 2026.'
assert OLD in src
src = src.replace(OLD, 'Ride details, fares, hours, history and the collection come from the museum&rsquo;s own website and its FareHarbor listing, seat status from FareHarbor, and the bridge figures and passport program from Kentucky and Woodford County tourism, all checked December 8, 2026. First written October 19, 2026, with background from Wikipedia. Photos are the museum&rsquo;s own, from its website and booking page.')

FAQ = [
 ('Is the Santa train in Versailles sold out?', 'Yes, for 2026. On December 8 the museum&rsquo;s FareHarbor calendar showed the three remaining Santa&rsquo;s Holiday Express trains, December 12 at 11 am and 2 pm and December 13 at 2 pm, as full with a waitlist on each. Joining a waitlist is free, and seats can open when other families reschedule.'),
 ('How much is the Bluegrass Railroad Santa train?', 'In 2026 Coach was $20 for ages 12 and up and $18 for ages 2 to 11, and First Class was $25 and $23, as the booking page listed them before the trains sold out. Children under 2 ride on a lap. Tickets are not refundable but can be rescheduled with 24 hours&rsquo; notice.'),
 ('What happens on Santa&rsquo;s Holiday Express?', 'Santa arrives at the station by train and boards with the families. During the 90-minute ride past horse farms and down to the Kentucky River palisades, he walks the cars with Frosty, the Grinch and elves so each child can share a list and get a photo. Conductors lead carols, everyone gets a candy cane, and hot chocolate waits back at the station.'),
 ('When do Bluegrass Railroad Museum Christmas tickets go on sale?', 'Usually two to three months before each departure. Members get early access to special event tickets, and the museum&rsquo;s newsletter announces new releases. Santa trains sell out, so families who want a 2027 seat should be ready by early fall.'),
 ('How much are Bluegrass Railroad Museum train tickets?', 'A regular excursion is $18 for ages 13 and up and $10 for ages 3 to 12, and under 3 ride free on a lap. Tickets include the indoor exhibits, the grounds are free, and members ride regular excursions free. Special event trains such as Santa and the pumpkin trains are priced separately.'),
 ('How long is the Bluegrass Railroad train ride?', 'About 90 minutes and 11 miles round trip. The train runs 5.5 miles from Woodford County Park to the Kentucky River gorge near Young&rsquo;s High Bridge at Tyrone, pauses while the locomotive runs around the train, and returns the same way.'),
 ('When does the Bluegrass Railroad Museum run trains?', 'Scenic excursions run on Saturdays from April to September; in 2026 they ran through September 26 at 11 am and 2 pm. Pumpkin Patch trains follow on October Saturdays, then Santa&rsquo;s Holiday Express on late November and December weekends. Mother&rsquo;s Day and Father&rsquo;s Day trains run in spring.'),
 ('What is Hobo Class on the Bluegrass Railroad?', 'An open-air car coupled directly behind the locomotive, added in 2026, with a carport-style roof. Riders hear the engine working and feel the countryside go by. It is reached by stairs, so it is not wheelchair accessible, and service animals ride only in Coach.'),
 ('What is the difference between Coach and First Class?', 'Coach uses antique commuter coaches with vinyl bench seats and windows that open in warm weather, with propane heaters in winter. First Class uses former long-distance cars with individual padded reclining seats, heat and air conditioning. Seating inside each class is first come, first served.'),
 ('Is the Bluegrass Railroad Museum wheelchair accessible?', 'Partly. A paved path runs from the lot to a ramp, the museum and the platform, and the restrooms are accessible. Coaches take standard wheelchairs up to 24 inches wide, but that car is not in every train, so message the museum before booking. First Class hallways are too winding for most chairs, and the open-air car is up a stairway.'),
 ('Is the Bluegrass Railroad Museum free?', 'The grounds are, every day from sunrise to sunset, and donations are welcome. The indoor museum opens on Saturdays and on Sundays when trains run and is included with a train ticket. The museum&rsquo;s pages list Saturday hours of 9:30 am to 5 pm and of 10 am to 4 pm, so call (859) 873-2476 before a special trip.'),
 ('Is the Bluegrass Scenic Railroad the same as the Bluegrass Railroad Museum?', 'Yes. Bluegrass Scenic Railroad and Museum, Bluegrass Railroad and Museum and Bluegrass Railroad Museum are all names for the same volunteer museum and excursion railroad at 175 Beasley Road in Woodford County Park, Versailles.'),
 ('Is Rail Explorers part of the Bluegrass Railroad Museum?', 'No. Rail Explorers is a separate company whose Bluegrass Division runs pedal rail bike tours on the museum&rsquo;s line in partnership with it, about 10 miles round trip and two hours, turning on the cliffs above the gorge. Book rail bikes with Rail Explorers and trains with the museum.'),
 ('What is the Bluegrass Train Experience?', 'A passport program from Kentucky Tourism linking 13 train attractions, the Bluegrass Railroad Museum among them. Pick up a passport at any of the attractions or a participating tourism office, collect a sticker at each stop, and trade them for prizes such as bandanas, enamel pins and magnets.'),
 ('Can you get off the train at Young&rsquo;s High Bridge?', 'On regular excursions the train pauses at the gorge overlook near the bridge, and the museum suggests cameras for close-up locomotive photos and the river view. Santa trains go down to the palisades without letting riders off. The train does not cross the bridge itself.'),
 ('Who started the Bluegrass Railroad Museum?', 'Members of the Bluegrass Railroad Club, a central Kentucky model railroad group, incorporated it in 1976. Boone B. Baldwin was its first president, and David Drake negotiated the county park agreement and the 1986 purchase of the Louisville Southern right of way. It is still run entirely by volunteers.'),
 ('Can we book a group trip, field trip or charter?', 'Yes. Weekday charters for groups of 30 or more can be booked 30 days ahead, parties of 15 or more can ask about group discounts, and field trips run from kindergarten up, with diesel cab visits for grades 4 to 12. Call (859) 873-2476 or email bluegrassrailroad@gmail.com; messages are returned within 48 hours.'),
 ('What train museums are near the Bluegrass Railroad Museum?', 'The La Grange Railroad Museum and My Old Kentucky Dinner Train in Bardstown are each about 42 miles away, the Kentucky Steam Heritage Corporation in Ravenna about 50 miles and the Kentucky Railway Museum in New Haven about 53 miles. In Versailles itself, the Nostalgia Station Toy &amp; Train Museum fills a 1911 L&amp;N station.'),
]
strip_t = lambda s: re.sub(r'\s+', ' ', H.unescape(re.sub(r'<[^>]+>', '', s))).strip()
faq = f'<h2 id="faq">Bluegrass Railroad Museum: <em>{len(FAQ)} questions, answered</em></h2><div class="rtt-post__faq">' + ''.join(f'<details id="faq-{i+1}"><summary>{q}</summary><p>{a}</p></details>' for i, (q, a) in enumerate(FAQ)) + '</div>'
toc = '<nav class="rtt-post__toc" aria-label="On this page"><p>On this page</p><ol>' + ''.join(f'<li><a href="#{a}">{b}</a></li>' for a, b in [
    ('christmas', 'Santa train'), ('story', 'The club and the line'), ('museum', 'The collection'), ('rides', 'Rides and fares'),
    ('year', 'Calendar and alerts'), ('kids', 'By age'), ('before', 'Getting there'), ('nearby', 'Nearby'), ('faq', 'Questions')]) + '</ol></nav>'

ld = json.loads(re.search(r'<script type="application/ld\+json">([\s\S]*?)</script>', ORIG).group(1))
LEDE = 'Bluegrass Railroad Museum in Versailles, Kentucky: a volunteer railroad on the 1880s Louisville Southern, 90-minute trains past horse farms to Young\'s High Bridge, and Santa\'s Holiday Express each December.'
PL = {"@type": "Place", "name": "Bluegrass Railroad Museum, Woodford County Park", "address": {"@type": "PostalAddress", "streetAddress": "175 Beasley Road", "addressLocality": "Versailles", "addressRegion": "KY", "postalCode": "40383", "addressCountry": "US"}}
FHU = 'https://fareharbor.com/embeds/book/bluegrassrailroadmuseum/items/749781/?full-items=yes&flow=no&asn=fhdn&asn-ref=rallytakesthetrain-usd&ref=rallytakesthetrain-usd'
def trip(key, name, desc, offers, dur, url):
    t = {"@type": "TouristTrip", "@id": f"{U}#trip-{key}", "name": name, "description": desc, "touristType": "Families", "itinerary": PL, "url": url}
    if offers:
        t["offers"] = [{"@type": "Offer", "name": n, "price": p, "priceCurrency": "USD", "url": url, **({"availability": "https://schema.org/SoldOut"} if so else {})} for n, p, so in offers]
    if dur: t['duration'] = dur
    return t
TT = [trip('santa', "Santa's Holiday Express, Versailles", 'A 90-minute Santa train from Woodford County Park past horse farms to the Kentucky River palisades; Santa, Frosty, the Grinch and elves visit every child, carols, candy canes and hot chocolate. 2026 trains ran November 28 to December 13; all remaining departures were sold out with waitlists on December 8, 2026.',
           [('Coach, ages 12 and up', 20, True), ('Coach, ages 2 to 11', 18, True), ('First Class, ages 12 and up', 25, True), ('First Class, ages 2 to 11', 23, True)], 'PT1H30M', FHU),
      trip('excursion', 'Scenic excursion to the Kentucky River gorge, Versailles', 'An 11-mile, 90-minute round trip on the former Louisville Southern from Versailles to the gorge near Young\'s High Bridge at Tyrone, with conductor narration and museum admission. Saturdays April to September.',
           [('Adult, 13 and up', 18, False), ('Child, 3 to 12', 10, False)], 'PT1H30M', S + '/train-excursions'),
      trip('pumpkin', 'Pumpkin Patch trains, Versailles', 'October Saturday special event excursions to the Kentucky River gorge; in 2026 October 3, 10, 17, 24 and 31.', None, 'PT1H30M', S + '/pumpkin-patch-express')]
museum_id = None
for n in ld['@graph']:
    t = n.get('@type'); ts = t if isinstance(t, list) else [t]
    if 'WebPage' in ts:
        n['dateModified'] = '2026-12-08'; n['lastReviewed'] = '2026-12-08'; n['description'] = LEDE
    if 'BlogPosting' in ts:
        n['dateModified'] = '2026-12-08T19:00:00-05:00'; n['description'] = LEDE
    if n.get('@id', '').endswith('#museum'):
        museum_id = n['@id']
        n['description'] = LEDE; n['priceRange'] = '$10 to $25'; n['telephone'] = '+1-859-873-2476'
        n['openingHoursSpecification'] = [{"@type": "OpeningHoursSpecification", "dayOfWeek": ["Saturday"], "opens": "09:30", "closes": "17:00"}]
        n['isAccessibleForFree'] = True
        n['additionalProperty'] = [p for p in n.get('additionalProperty', []) if p.get('name') not in ('Admission', 'Train fares', 'Train rides')] + [
            {"@type": "PropertyValue", "name": "Grounds", "value": "Free, daily, sunrise to sunset"},
            {"@type": "PropertyValue", "name": "Regular excursion fare 2026", "value": "$18 ages 13 and up, $10 ages 3 to 12, under 3 free on a lap, members free"},
            {"@type": "PropertyValue", "name": "Santa's Holiday Express fare 2026", "value": "Coach $20 ages 12 and up, $18 ages 2 to 11; First Class $25 and $23"},
            {"@type": "PropertyValue", "name": "Founded", "value": "1976 by members of the Bluegrass Railroad Club"},
            {"@type": "PropertyValue", "name": "Line", "value": "5.5 miles of the 1880s Louisville Southern, Versailles to Tyrone"}]
        so = n.get('subjectOf'); so = so if isinstance(so, list) else ([so] if so else [])
        n['subjectOf'] = so + [{"@id": x['@id']} for x in TT]
    if 'FAQPage' in ts:
        n['mainEntity'] = [{"@type": "Question", "@id": f"{U}#faq-{i+1}", "url": f"{U}#faq-{i+1}", "name": strip_t(q), "answerCount": 1, "acceptedAnswer": {"@type": "Answer", "url": f"{U}#faq-{i+1}", "text": strip_t(a)}} for i, (q, a) in enumerate(FAQ)]
assert museum_id
for t in TT: t['provider'] = {"@id": museum_id}
ld['@graph'] += TT
def types(o):
    if isinstance(o, dict):
        if o.get('@type') == 'Event': raise SystemExit('Event node')
        [types(v) for v in o.values()]
    elif isinstance(o, list): [types(v) for v in o]
types(ld)
LD = '<script type="application/ld+json">' + json.dumps(ld, ensure_ascii=False).replace('</', '<\\/') + '</script>'

CSS = R('amsrc/amx.css'); FONT = R('amsrc/font.html')
RCSS = R('amsrc/repair.css').replace('rtt-mp-arkansas-and-missouri-railroad-springdale', 'rtt-mp-' + SLUG).replace('amx-repair-css', 'amx-repair-css-bgr')
RCSS = re.sub(r'[^{}]*(?:rtt-mp-rally|rtt-s1|rtt-look-inside)[^{}]*\{[^{}]*\}', '', RCSS)
P = '.rtt-post.rtt-post.amx-page '
EXTRA = ('<style id="amx-bgr-css">' + P + 'figure.amx-ph{margin:22px 0!important;padding:0!important}'
 + P + 'figure.amx-ph img{display:block;width:100%!important;height:auto!important;max-height:460px;object-fit:cover;border-radius:0!important;margin:0!important}'
 + P + 'figure.amx-ph figcaption{margin:6px 0 0!important;font-size:13px!important;color:#6b5f55!important}'
 + P + 'figure.amx-ph figcaption span{display:block;font-size:12px}'
 + P + '.amx-share img{object-fit:cover}' + P + 'button.amx-link{border:0!important;background:none!important;padding:0!important;cursor:pointer}'
 + P + '.amx-tbl{position:relative}'
 + P + '.amx-tbl table{table-layout:fixed;width:100%;min-width:0!important}' + P + '.bgr-board th:first-child,' + P + '.bgr-cls th:first-child{width:30%}' + P + '.amx-tbl th,' + P + '.amx-tbl td{min-width:0;overflow-wrap:anywhere}'
 + P + '.bgr-board td,' + P + '.bgr-board td:nth-child(2),' + P + '.bgr-board td:nth-child(3),' + P + '.bgr-cls td,' + P + '.bgr-cls td:nth-child(2),' + P + '.bgr-cls td:nth-child(3){font:600 14px/1.4 "Nunito",sans-serif!important;font-stretch:100%!important;white-space:normal!important;color:#231c19!important;text-align:left!important}'
 + P + '.bgr-board thead th,' + P + '.bgr-cls thead th{color:#f8f4ee!important}'
 + P + '.bgr-era dt b,' + P + '.bgr-roster dt b{white-space:normal}'
 + P + '#christmas .amx-trip__n span,' + P + '#rides .amx-trip__n span{font-size:12px;max-width:110px;line-height:1.2}'
 + '@media (max-width:600px){' + P + '.bgr-board th,' + P + '.bgr-board td,' + P + '.bgr-cls th,' + P + '.bgr-cls td{padding:8px 6px!important}}</style>')
JS = R('amsrc/amx.js')
JS = re.sub(r'NAMES=\{[^}]*\}', 'NAMES=' + json.dumps({k: H.unescape(v) for k, v in NAMES.items()}, ensure_ascii=False), JS, count=1)
for a, b in [('https://www.rallytakesthetrain.com/museums/arkansas-and-missouri-railroad-springdale', U),
             ('Arkansas & Missouri Railroad: train rides from Springdale and Van Buren, cars and fares', 'Bluegrass Railroad Museum: Versailles Santa train, excursions and fares'),
             ('"arkansas-missouri"', '"bluegrass-railroad-museum"'), ('"amx-1"', '"amx-bgr-1"'), ('"ar-springdale"', '"ky-versailles"'),
             ('"Arkansas & Missouri Railroad"', '"Bluegrass Railroad Museum"'), ('"Springdale"', '"Versailles"'), ('"Arkansas"', '"Kentucky"')]:
    assert a in JS, a
    JS = JS.replace(a, b)
assert 'rkansas' not in JS and 'Springdale' not in JS

MAIN = '<div class="rtt-post rtt-mu-page rtt-mp amx-page">'
NEW = (head + MAIN + toc + xmas + story + museum + trips + year + kids + before + people + near + share + more + claim + src + faq
       + '<nav class="rtt-route-crumb" aria-label="Back"><a href="/museums/train-museums-kentucky"><span aria-hidden="true">&larr;</span> All train museums in Kentucky</a></nav>' + LD + '</div>\n' + xl + '\n' + FONT + CSS + RCSS + EXTRA + JS)
open(os.path.join(D, 'body.html'), 'w').write(NEW)
vis = re.sub(r'<(script|style)\b[\s\S]*?</\1>', ' ', NEW)
txt = H.unescape(re.sub(r'<[^>]+>', ' ', re.sub(r'<svg\b[\s\S]*?</svg>', ' ', vis)))
print('words', len(txt.split()), 'bytes', len(NEW), 'faq', len(FAQ))
print('bad', [w for w in ['—', '–', '!', 'magical', 'Magical', ' - ', 'amazon', 'Amazon', 'coloring', 'Barnes'] if w in txt], [w for w in ['rtt-s1', 'look-inside', 'rtt-mp-rally', 'rtt-free', 'amazon.com'] if w in NEW])
fhl = re.findall(r'<a [^>]*href="https://fareharbor[^"]*"[^>]*>', NEW)
print('fh links', len(fhl), 'untagged', [a for a in fhl if 'asn=fhdn' not in a or 'sponsored' not in a or '_blank' not in a or 'data-ke-skip' not in a or 'data-no-rbo' not in a])
