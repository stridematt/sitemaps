# Lorain & West Virginia Railway (Wellington, OH): A&M design (RULE ONE), no Rally ads (RULE ZERO), railroad photos with credit.
import re, json
W = '/home/claude/museum-work/lorain-and-west-virginia-railway-wellington-ohio/'
SLUG = 'lorain-and-west-virginia-railway-wellington-ohio'
PU = 'https://www.rallytakesthetrain.com/museums/' + SLUG
org = open(W + 'orig.html').read()
am = open(W + 'am.html').read()

def cut(s, a, b, inc=True):
    i = s.find(a); assert i >= 0, a
    j = s.find(b, i); assert j >= 0, b
    return s[i:j + (len(b) if inc else 0)]

LW = 'https://www.lwvry.org'
ETIX = 'https://www.etix.com/ticket/v/18331/lorain-west-virginia-railway'
RIDE = '/christmas-train-rides/ohio/santa-train-wellington'
def ext(href, label, cls='amx-link'):
    return '<a class="%s" href="%s" target="_blank" rel="noopener">%s<span class="rtt-sr"> (opens in a new tab)</span></a>' % (cls, href, label)
def btn(href, label, go=True):
    return ext(href, label, 'amx-btn amx-btn--go' if go else 'amx-btn')
WX = 'https://static.wixstatic.com/media/47f7f3_%s~mv2.jpg'
def wx(k, w, h, name):
    return (WX % k) + '/v1/fit/w_%d,h_%d,q_85/%s.jpg' % (w, h, name)
def photo(src, w, h, alt, cap, credit):
    return ('<figure class="amx-ph%s"><img src="%s" width="%d" height="%d" alt="%s" loading="lazy" decoding="async">'
            '<figcaption>%s <span>Photo: %s</span></figcaption></figure>') % (' lwx-tall' if h > w else '', src, w, h, alt, cap, credit)
P_E8 = (wx('a09d39575ecf44749d214cfb99a28e5d', 1200, 900, 'lwv-101-woods'), 1200, 900)
P_AIR = (wx('f431a2d2b6f140928c9327c1e5d6bb30', 1200, 675, 'wellington-station-aerial'), 1200, 675)
P_SANTA = (wx('e22f1e405ab9424db1b710b426d4af53', 600, 800, 'santa-aboard'), 600, 800)
P_DEPOT = (wx('32cb7ecbfd5443ff88fd6cc8895362c3', 1024, 579, 'oberlin-freight-depot-1919'), 1024, 579)
P_MAP = (wx('01f5004d72d540df8a31ff8b50717e96', 960, 722, 'wle-1925-map'), 960, 722)
P_PROJ = (wx('789181a314b84b549e4a879a6db6d637', 600, 927, 'lwv-project-map'), 600, 927)
P_CAB = (wx('785c3a4a64004e8298724a95228d1fa9', 1024, 674, 'chessie-caboose'), 1024, 674)
LWV = 'Lorain &amp; West Virginia Railway'

# ---------- pieces kept from the original page ----------
crumb = cut(org, '<nav class="rtt-mp-crumb"', '</nav>')
badges = cut(org, '<p class="rtt-mu-badges">', '</p>')
badges = badges.replace('Event trains in April, June, October and from late November to mid December', 'Last Santa Trains December 12 and 13, 2026')
passrow = cut(org, '<p class="rtt-mp-row">', '</span></span></p>')
assert 'rtt-mu-pass' in passrow
acts = cut(org, '<div class="rtt-mp-acts">', 'Email</a></div>').replace('>Museum website<', '>Railway website<')
socs = cut(org, '<p class="rtt-mu-k rtt-mp-k2">', '</a></div>')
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
 '<h2 id="nearby">More rail stops around Lorain County</h2><p>Two other Santa trains run within about 35 miles this month. The '
 '<a href="/museums/mad-river-and-nkp-railroad-museum-bellevue-ohio">Mad River &amp; NKP Railroad Museum</a> in Bellevue, about 33 miles west, gives caboose rides with Santa on '
 '<a href="/christmas-train-rides/ohio/holiday-train-bellevue">December 12 and 13</a>, the same weekend as the last Wellington trains, and the '
 '<a href="/museums/orrville-railroad-heritage-society-ohio">Orrville Railroad Heritage Society</a>, about 33 miles southeast, runs <a href="/christmas-train-rides/ohio/riding-with-santa-orrville">Riding with Santa</a> through December 19. '
 'The <a href="/museums/cuyahoga-valley-scenic-railroad-peninsula-ohio">Cuyahoga Valley Scenic Railroad</a>, about 36 miles away, has its evening '
 '<a href="/christmas-train-rides/ohio/north-pole-adventure-independence">North Pole Adventure</a> until December 22. Closest of all is the '
 '<a href="/museums/northern-ohio-railway-museum-seville">Northern Ohio Railway Museum</a>, about 19 miles east. The full state list is on our '
 '<a href="/museums/train-museums-ohio">Ohio train museums</a> map.</p>', 1)

# ---------- top ----------
top = ('<div class="rtt-post rtt-mu-page rtt-mp rtt-mp-top" id="rtt-mp-%s" data-slug="%s" data-st="OH">\n' % (SLUG, SLUG) + crumb +
 '<p class="rtt-post__meta"><span>Wellington, Ohio &middot; Updated December 8, 2026 &middot; 13 min read</span></p>'
 + badges +
 '<p class="rtt-post__lede">In Wellington, volunteers of the Lake Shore Railway Association run trains on a 1906 branch line that once fed the Lorain steel mill, and on December 12 and 13 their decorated Santa Train makes its last short trips of 2026 from the station on State Route 18.</p>'
 + passrow + '</div>\n')

toc = ('<nav class="rtt-post__toc" aria-label="On this page"><p>On this page</p><ol>'
 '<li><a href="#xmas">Santa&rsquo;s last weekend on the Wellington branch</a></li>'
 '<li><a href="#story">Built for Lorain&rsquo;s steel, kept by its neighbors</a></li>'
 '<li><a href="#depot">A freight house that rode over from Oberlin</a></li>'
 '<li><a href="#roster">What pulls and what you sit in</a></li>'
 '<li><a href="#cars">Coach, caboose or the open gondola</a></li>'
 '<li><a href="#year">Six seasons out of one station</a></li>'
 '<li><a href="#kids">Which Wellington train for which child</a></li>'
 '<li><a href="#before">Pickup window, no refunds and other station rules</a></li>'
 '<li><a href="#nearby">More rail stops around Lorain County</a></li>'
 '<li><a href="#faq">Questions</a></li></ol></nav>')

# ---------- 1. Christmas ----------
board = ('<ul class="amx-cal lwx-board" role="list" aria-label="Santa Train 2026 departures">'
 '<li><b>Nov 28 and 29</b><span>Opening weekend, already run.</span></li>'
 '<li><b>Dec 5 and 6</b><span>Second weekend, already run.</span></li>'
 '<li><b>Sat Dec 12</b><span>Five trains: 12:30, 2:00, 3:30, 5:00 and 6:30 pm. The 5:00 and 6:30 leave around and after dark, when the decorations show best.</span></li>'
 '<li><b>Sun Dec 13</b><span>Four trains: 12:30, 2:00, 3:30 and 5:00 pm. The last Santa Train of the year.</span></li></ul>')

xmas = ('<section class="rtt-mp-sec amx amx-trips amx-xmas" id="xmas" aria-labelledby="lwx-xmas-h"><h2 id="lwx-xmas-h">Santa&rsquo;s last weekend on the Wellington branch</h2>'
 '<p>The Santa Train here is deliberately small. You board a train the volunteers have decorated for the season, it eases about a mile and a half north toward Pittsfield Township, stops, and then backs all the way to the station. The outing includes a chance to visit with Santa, and every child under 12 is handed a reindeer bell to take home. '
 'Nobody is selling a show or a North Pole set. It is a family ride on a real branch line with a visit from Santa, short enough that a two-year-old will still be happy when you get back to the car.</p>'
 '<ol class="amx-list" role="list">'
 '<li class="amx-trip amx-trip--xmas"><div class="amx-trip__n"><b>3</b><span>miles, there and back</span></div><div class="amx-trip__b"><h3>Santa Train 2026</h3>'
 '<p class="amx-trip__k">November 28 and 29, December 5 and 6, and December 12 and 13, 2026. Saturdays at 12:30, 2:00, 3:30, 5:00 and 6:30 pm; Sundays at 12:30, 2:00, 3:30 and 5:00 pm. About 30 to 45 minutes from the Wellington station, 46485 State Route 18.</p>'
 '<p class="amx-trip__fare">Adults $25.70. Children under 12 and seniors 60 and over $18.92. Infants under 2 $5.65. Every rider needs a ticket, including babies, and the ticket seller adds a convenience fee.</p>'
 '<p>Santa Train tickets are sold online only and must be bought ahead, because seating is limited. You then collect the actual ticket at the office inside the station 15 to 30 minutes before your train; a printout of your order will not get anyone aboard. Tickets cannot be refunded and are good only for the date and time on them.</p>'
 '<div class="amx-trip__act">' + btn(ETIX, 'Buy Santa Train tickets') + ext(LW + '/santa-trains', 'Santa Trains page') +
 '<a class="amx-link" href="' + RIDE + '">Our Wellington Santa Train page</a></div></div></li></ol>'
 '<h3 class="amx-h3">The 2026 Santa Train calendar</h3>' + board +
 photo(P_SANTA[0], P_SANTA[1], P_SANTA[2], 'Santa in a red suit and white beard stands beside a Christmas tree hung with tinsel and colored lights, in a wood-walled room with a railroad crossing sign behind him', 'Santa beside the tree at the railway.', LWV) +
 '<aside class="amx amx-dm" aria-label="Santa Train tips from the railway"><div class="rtt-mp-dm"><p class="rtt-mu-k">Before your Santa Train</p><ol class="rtt-mp-dm__list" role="list">'
 '<li><b>Count every head</b><span>The infant fare exists because even a lap baby needs a ticket here, so count everyone in the car when you order.</span></li>'
 '<li><b>Aim for 30 minutes early</b><span>The office opens ticket pickup 15 to 30 minutes before each train, and the train leaves on the dot.</span></li>'
 '<li><b>Rain does not cancel it</b><span>The Santa Train runs whatever the weather. If the railway itself has to call off a ride, it refunds.</span></li>'
 '<li><b>Stay home if sick</b><span>The railway asks anyone who is unwell to skip the ride. Since tickets are not refundable, weigh that before you buy.</span></li></ol></div></aside>'
 '<figure class="amx-ph lwx-vid"><div class="lwx-vid__f"><iframe src="https://www.youtube-nocookie.com/embed/S0zqMaR_e-U" title="L&amp;WV RY 2018 Santa Train, video by Frank Walko" loading="lazy" allow="accelerometer; encrypted-media; gyroscope; picture-in-picture" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe></div>'
 '<figcaption>The 2018 Santa Train, filmed along the line. <span>Video: Frank Walko, shared on the railway&rsquo;s video page</span></figcaption></figure>'
 '<p class="amx-note">Dates, times, fares and rules from the railway&rsquo;s Santa Trains page (last updated by the railway November 3, 2026) and its schedule page, both checked December 8, 2026. The railway&rsquo;s schedule page gives the Santa ride as 30 to 50 minutes; the newer Santa page says 30 to 45. We could not see live seat counts, because the Etix ticket pages do not load outside a browser, so check the button above for what is left.</p></section>')

# ---------- 2. History ----------
def roster(rows):
    return '<dl class="amx-roster">' + ''.join('<div><dt><b>%s</b><span>%s</span></dt><dd>%s</dd></div>' % r for r in rows) + '</dl>'

story = ('<section class="rtt-mp-sec amx" id="story" aria-labelledby="lwx-story-h"><h2 id="lwx-story-h">Built for Lorain&rsquo;s steel, kept by its neighbors</h2>'
 '<p>The Lorain &amp; West Virginia was never a passenger line in its working life. The Wheeling &amp; Lake Erie and the Wabash built it in 1906 to get traffic to and from the steel mill in Lorain, back when Lorain County was one of the busiest industrial corners of Ohio. A 1925 Wheeling &amp; Lake Erie timetable map still shows it as a fully owned subsidiary of the Wheeling, a short spur running north toward the lake.</p>'
 + photo(P_MAP[0], P_MAP[1], P_MAP[2], 'An old railroad map of northern Ohio and western Pennsylvania with a red oval around a short north and south line ending at Lorain on Lake Erie', 'The 1925 Wheeling &amp; Lake Erie map, with the L&amp;WV circled.', 'Lorain &amp; West Virginia Railway collection') +
 '<p>Railroad mergers in the 1940s, 1950s and 1960s left the branch doing work that other lines could do, and traffic thinned. Then a washout in the 1960s cut it in two and through service ended. In April 1977 the Norfolk &amp; Western, which owned it by then, gave notice that it meant to abandon the line.</p>'
 '<p>Rail fans who lived nearby did not want the rails pulled. In 1979 they organized the Lake Shore Railway Association, a 501(c)(3) nonprofit set up to save the line, run excursions on it with historic equipment, and teach the railroad history of Lorain County. It took them until 1991 to buy the southern 7.8 miles. The first passenger trains ran in 1993, the week of the Lorain County Fair, and the association has kept buying more of the old route since. About six miles at the south end have been rebuilt for trains so far.</p>'
 + roster([
   ('1906', 'Branch built', 'The Wheeling &amp; Lake Erie and the Wabash lay the line to serve the Lorain steel mill.'),
   ('1960s', 'Washout', 'A washout splits the branch and ends through trains, after decades of mergers had already drained its traffic.'),
   ('1977', 'Abandonment notice', 'In April the Norfolk &amp; Western announces it will abandon the line.'),
   ('1979', 'LSRA founded', 'Local volunteers form the Lake Shore Railway Association to save it.'),
   ('1991', '7.8 miles bought', 'The association buys the southern end of the old route.'),
   ('1993', 'First riders', 'Excursions begin during the Lorain County Fair week.'),
   ('1997', 'No. 101 arrives', 'An E8A diesel becomes L&amp;WV 101; it is repainted and upgraded for higher speed in 2002.'),
   ('2025', 'Donated ties', 'Timiny Rail Maintenance gives relay ties and track material, after helping rebuild the State Route 303 crossing.')]) +
 '<h3 class="amx-h3">The whole route, on the railway&rsquo;s own map</h3>'
 '<p>The association&rsquo;s L&amp;WV Project map traces the old line from Wellington north through Pittsfield, past Oberlin, South Amherst and Amherst, then east around Elyria to Lorain and Sheffield near Lake Erie. Its legend splits the route by owner: the Lake Shore Railway Association, the Ohio Turnpike, and Norfolk Southern. A star marks the rebuilt track reaching Hughes Road near Pittsfield. '
 'The map&rsquo;s text calls the L&amp;WV Ohio&rsquo;s only line-haul railroad lying entirely inside one county, says the association raised nearly $2.5 million to buy its sections and restore the first 6.2 miles from Wellington, and notes an agreement with the Ohio Turnpike Commission, made possible through Governor Bob Taft&rsquo;s office, so the rail line can live alongside a turnpike interchange at State Route 58. For the deeper history it points readers to The Nickel Plate Story by the late John Rehor, published by Kalmbach.</p>'
 + photo(P_PROJ[0], P_PROJ[1], P_PROJ[2], 'A hand-drawn map of Lorain County, Ohio, with a brown and red rail line running from Pittsfield north past Oberlin and Amherst to Lorain on Lake Erie, a legend of owners and a text panel about the project', 'The L&amp;WV Project map, undated, from the railway&rsquo;s website.', LWV) +
 '<p>Everyone on the railroad is a volunteer: the engineer, the person who takes your ticket, the track crew, even whoever keeps the website up. They have weekday jobs and give their weekends or vacation days to this, and the railway says only a few jobs are ever contracted out. Ticket sales are most of the income and pay for insurance, fuel, upkeep on the equipment and the track. The association&rsquo;s stated hope is to bring all of its 20-plus miles back into service, which depends on finding the money to do it.</p>'
 '<p>Track work never really stops. In March 2025 the association announced that Timiny Rail Maintenance, which had already worked with it on rebuilding the railroad crossing at State Route 303, was donating relay ties and other material it no longer needed, so it could go back into the L&amp;WV. For now most rides turn back about two miles north of Wellington while that work continues farther up the line.</p></section>')

depot = ('<section class="rtt-mp-sec amx" id="depot" aria-labelledby="lwx-depot-h"><h2 id="lwx-depot-h">A freight house that rode over from Oberlin</h2>'
 '<p>The building you pick up tickets in is older than the railway by half a century. It began as a freight depot in Oberlin, about nine miles north of Wellington, on the line the Toledo, Norwalk &amp; Cleveland Railroad opened in 1853. Mergers in 1869 folded that company into the Lake Shore &amp; Michigan Southern, which in turn became part of the New York Central System.</p>'
 '<p>When the building was taken apart for its move, the contractor reportedly found an 1853 penny tucked in one of the rafters, which is why the association believes at least part of it dates from that first year. Slated for demolition, it was saved by the Lake Shore Railway Association together with the Nordson Foundation, taken down piece by piece and rebuilt in Wellington in the late 1990s, where it now serves as the station.</p>'
 + photo(P_DEPOT[0], P_DEPOT[1], P_DEPOT[2], 'A black and white photograph of a long, low wooden freight depot with a loading dock, beside a railroad track and a boxcar', 'The freight depot in Oberlin on June 18, 1919, when it belonged to the New York Central.', 'Allen County Museum, John H. Keller Railroad Archives, via the L&amp;WV') +
 photo(P_AIR[0], P_AIR[1], P_AIR[2], 'An aerial view of a long gray depot building, a red and silver passenger train and a parking lot full of cars, with fall trees and farm fields behind', 'The Wellington station on a busy fall day, train alongside.', 'David Kelsch') + '</section>')

roster_sec = ('<section class="rtt-mp-sec amx" id="roster" aria-labelledby="lwx-ro-h"><h2 id="lwx-ro-h">What pulls and what you sit in</h2>'
 '<p>Every L&amp;WV train is made up from the same short roster, most of it from the 1950s, with the coaches painted in 2002 to match the locomotive.</p>'
 + roster([
   ('101', 'The locomotive', 'An E8A built by EMD in 1950 for the Chicago &amp; North Western. It later pulled commuters for Metra, went to the Wisconsin &amp; Southern, and became L&amp;WV 101 in 1997.'),
   ('LIRR', 'The coaches', 'Early 1950s Pullman commuter cars from the Long Island Rail Road, bought in 1998 and refurbished in 2002. Their own generators run the lights, heat and air conditioning.'),
   ('B&amp;LE', 'The open car', 'A Bessemer &amp; Lake Erie gondola that once carried coils of steel, painted and fitted with benches in 2014.'),
   ('1949', 'The caboose', 'A former Chesapeake &amp; Ohio caboose, later Chessie System 900293, a favorite on the Fair Trains.')]) +
 photo(P_E8[0], P_E8[1], P_E8[2], 'A maroon and silver diesel locomotive numbered 101 with its headlight on comes toward the camera on a track through a tunnel of green trees', 'No. 101 coming through the woods north of Wellington.', LWV) +
 '</section>')

# ---------- 3. Booking ----------
cars = ('<section class="rtt-mp-sec amx amx-cars" id="cars" aria-labelledby="lwx-cars-h"><h2 id="lwx-cars-h">Coach, caboose or the open gondola</h2>'
 '<p>On most event trains you choose between two tickets: a seat in one of the old Long Island coaches, or a place in the caboose, the car that used to ride at the end of every freight train with the crew inside. The caboose costs more, and it is the seat children talk about afterward. The open gondola is a third way to ride when the railway decides to use it; weather and how many volunteers are working that day decide, so you cannot book it ahead.</p>'
 '<div class="amx-tbl" role="region" aria-label="Fares by trip, checked December 8, 2026" tabindex="0"><table><thead><tr><th scope="col">Trip</th><th scope="col">Adult coach</th><th scope="col">Adult caboose</th><th scope="col">Children</th><th scope="col">How it works</th></tr></thead><tbody>'
 '<tr><th scope="row">Santa Train</th><td>$25.70</td><td>n/a</td><td>$18.92</td><td>One fare for the whole train. Under 12 and 60 plus pay $18.92, under 2 pay $5.65.</td></tr>'
 '<tr><th scope="row">Fall Foliage</th><td>$16.95</td><td>$22.60</td><td>Less</td><td>Seniors and children get a discount; the railway does not list the amounts.</td></tr>'
 '<tr><th scope="row">Pumpkin Patch Limited</th><td>$25.42</td><td>$33.90</td><td>Less</td><td>A pumpkin from the patch is included in every ticket.</td></tr>'
 '<tr><th scope="row">Heritage caboose rides</th><td>n/a</td><td>$12</td><td>$5</td><td>June only, children 12 and under $5, sold at the station that day.</td></tr>'
 '</tbody></table></div>'
 + photo(P_CAB[0], P_CAB[1], P_CAB[2], 'A bright red caboose with a cupola and a crew member on its back platform, coupled behind an open gondola car of riders and a passenger coach on a track through fields', 'The Chessie caboose at the tail of a train, open car ahead of it.', 'Fred Struckmann Photography, via the L&amp;WV') +
 '<p class="amx-note">Fares from the railway&rsquo;s 2026 schedule and Santa Trains pages, checked December 8, 2026. The Easter Train fare is not posted.</p></section>')

year = ('<section class="rtt-mp-sec amx amx-year" id="year" aria-labelledby="lwx-yr-h"><h2 id="lwx-yr-h">Six seasons out of one station</h2>'
 '<p>The L&amp;WV has no daily timetable. It runs special event trains a handful of weekends a year, and tickets for each go on sale 30 to 60 days before it. This is how the 2026 calendar went, the best guide to 2027 until the railway posts new dates.</p>'
 '<ul class="amx-cal" role="list">'
 '<li><b>April</b><span>Easter Train (April 4 in 2026): ride to the woods, get off for an egg hunt, ride back.</span></li>'
 '<li><b>June</b><span>Railroad Heritage Caboose Trains and Membership Appreciation, the Saturday before Father&rsquo;s Day (June 20 in 2026), short caboose rides from noon to about 3:30 pm.</span></li>'
 '<li><b>October</b><span>Fall Foliage on three weekends (October 3 and 4, 10 and 11, 17 and 18 in 2026) at 1:30 pm, 35 to 50 minutes, about 2 miles north and back.</span></li>'
 '<li><b>October</b><span>Fall Bluegrass Train with The Bear Pickins Band (October 3, 1:30 pm), music in the coach only.</span></li>'
 '<li><b>October</b><span>L&amp;WV Pumpkin Patch Limited (October 4 and 10 at 3:30 pm), 1 to 1.5 hours with a stop to pick a pumpkin. Wine on the Rails and a Sweetest Day Train are on the calendar too.</span></li>'
 '<li><b>Nov and Dec</b><span>Santa Trains on three weekends, ending December 13 this year.</span></li></ul>'
 '<form class="amx-alert" id="ticket-alerts" novalidate aria-labelledby="lwx-al-h"><h3 id="lwx-al-h">Get a note when Wellington tickets open</h3><p>Because each event goes on sale only a month or two ahead, it is easy to miss. Pick the trains you care about and we will email you once when the railway posts them.</p>'
 '<fieldset><legend class="rtt-sr">Trains to hear about</legend>'
 '<label><input type="checkbox" name="s" value="santa-2027" checked><span>Santa Train 2027</span></label>'
 '<label><input type="checkbox" name="s" value="easter-2027"><span>Easter Train 2027</span></label>'
 '<label><input type="checkbox" name="s" value="caboose-2027"><span>June caboose rides 2027</span></label>'
 '<label><input type="checkbox" name="s" value="pumpkin-2027"><span>Fall Foliage and Pumpkin Patch 2027</span></label></fieldset>'
 '<div class="amx-alert__row"><label class="rtt-sr" for="amx-email">Your email</label><input id="amx-email" type="email" autocomplete="email" inputmode="email" placeholder="you@example.com" required><button type="submit" class="amx-btn amx-btn--go"><span>Email me</span></button></div>'
 '<p class="amx-alert__err" role="alert"></p><p class="amx-alert__fine">This list belongs to Rally Takes the Train, not the Lake Shore Railway Association, and we never pass your address along. Unsubscribe from any email with one click. <a href="/privacy">Privacy policy</a></p><p class="amx-alert__ok" role="status" hidden></p></form>'
 '<p>The railway also keeps its own mailing list on the schedule page at lwvry.org, and it takes groups: classes, birthday parties, even weddings can ask about a special train or renting a whole car at a special rate. Write to the railway with your date; as an all-volunteer line with vintage cars, it says it will try to make it work.</p></section>')
NAMES = {'santa-2027': 'Santa Train 2027', 'easter-2027': 'Easter Train 2027', 'caboose-2027': 'June caboose rides 2027', 'pumpkin-2027': 'Fall Foliage and Pumpkin Patch 2027'}

# ---------- 4. kids, before ----------
kids = ('<section class="rtt-mp-sec amx" id="kids" aria-labelledby="lwx-kids-h"><h2 id="lwx-kids-h">Which Wellington train for which child</h2>'
 '<p>Short is the whole point here. Most L&amp;WV rides are under an hour, the cars are the kind that still have real steps and windows, and each event gives children something to do off the train or on it. Pick by age and by how long your child sits still.</p>'
 '<ul class="amx-age" role="list">'
 '<li><b>Under 2</b><span>The Santa Train is 30 to 45 minutes and costs $5.65 for a baby. A bottle or snack for the ride back is plenty.</span></li>'
 '<li><b>2 to 5</b><span>The Easter Train egg hunt in the woods, or Santa in December. Both put the exciting part in the middle of a short trip.</span></li>'
 '<li><b>5 to 9</b><span>The Pumpkin Patch Limited: an hour or more, a walk through the patch, and a pumpkin of their own to carry home.</span></li>'
 '<li><b>Any age</b><span>The June heritage day, when $5 buys a child a ride in the caboose itself.</span></li></ul>'
 '<p>Bells go to children under 12 on the Santa Train, so older siblings may notice they are left out; a word beforehand helps. Dress for the weather, especially for the spring egg hunt and the October pumpkin stop, which both mean walking on uneven ground in the woods.</p></section>')

panel = ('<div class="rtt-mp-panel amx-glance"><div class="rtt-route-facts rtt-mp-glance"><p class="rtt-route-facts__k">Lorain &amp; West Virginia Railway at a glance</p><dl>'
 '<dt>Trains</dt><dd>Event trains only: April, June, October and late November to mid December</dd>'
 '<dt>Christmas</dt><dd>Santa Train November 28 and 29, December 5 and 6, 12 and 13, 2026</dd>'
 '<dt>Santa fares</dt><dd>Adults $25.70; under 12 and 60 plus $18.92; under 2 $5.65</dd>'
 '<dt>Other fares</dt><dd>Fall Foliage $16.95 coach, $22.60 caboose; Pumpkin Patch $25.42 and $33.90; June caboose $12, kids $5</dd>'
 '<dt>Ride length</dt><dd>30 to 50 minutes; Pumpkin Patch Limited 1 to 1.5 hours</dd>'
 '<dt>Tickets</dt><dd>On Etix 30 to 60 days ahead; Santa Train online only; June rides at the station only</dd>'
 '<dt>Accessibility</dt><dd>Not wheelchair accessible, the railway says, because of its vintage equipment and building</dd></dl>'
 '<p class="rtt-mp-checked">Dates, fares and rules as the railway posts them, checked December 8, 2026. Confirm before you go.</p>'
 '<ul class="rtt-mp-hl" role="list"><li>Line built in 1906</li><li>Saved by volunteers since 1979</li><li>Rides since 1993</li><li>Coach or caboose seats</li><li>Pick-your-own pumpkin train</li><li>Santa Trains in December</li></ul></div>'
 '<div class="rtt-mp-contact" id="contact"><p class="rtt-mu-k">Contact and directions</p><ul class="rtt-mp-contact__list">'
 '<li><span>Station</span><a href="https://www.google.com/maps/search/?api=1&amp;query=Lorain%20%26%20West%20Virginia%20Railway%2C%2046485%20State%20Route%2018%2C%20Wellington%2C%20OH%2044090" target="_blank" rel="noopener">46485 State Route 18, Wellington, OH 44090<span class="rtt-sr">(opens in a new tab)</span></a></li>'
 '<li><span>Mail</span><span>Lake Shore Railway Association, PO Box 3, Wellington, OH 44090</span></li>'
 '<li><span>Phone</span><a href="tel:+14406476660">(440) 647-6660</a></li>'
 '<li><span>Tickets</span><a href="mailto:sales@lwvry.org">sales@lwvry.org</a></li>'
 '<li><span>Membership</span><a href="mailto:membership@lwvry.org">membership@lwvry.org</a></li>'
 '<li><span>Operations</span><a href="mailto:operations@lwvry.org">operations@lwvry.org</a></li>'
 '<li><span>General</span><a href="mailto:lakeshorerailway@lwvry.org">lakeshorerailway@lwvry.org</a></li>'
 '<li><span>Website</span><a href="https://www.lwvry.org/" target="_blank" rel="noopener">lwvry.org<span class="rtt-sr">(opens in a new tab)</span></a></li></ul>'
 + socs + acts + '</div></div>')

before = ('<section class="rtt-mp-sec amx" id="before" aria-labelledby="lwx-bf-h"><h2 id="lwx-bf-h">Pickup window, no refunds and other station rules</h2>'
 '<p>Put 46485 State Route 18 in your map app, not the PO Box, which is for mail. The station is in Wellington in southern Lorain County, and the railway&rsquo;s aerial photo shows its parking lot right beside the depot.</p>'
 '<ul class="amx-dos" role="list">'
 '<li><b>Your order is not your ticket.</b> Every ticket has to be collected at the station office before boarding; printed confirmations are not accepted at the train.</li>'
 '<li><b>Check the date before you pay.</b> The railway has a no refund policy, and a ticket is good only for the date and time printed on it, so make sure you picked the right train.</li>'
 '<li><b>The railway refunds if it cancels.</b> If something outside its control stops an event, it promises as much notice as it can and your money back, or an exchange for another time.</li>'
 '<li><b>Rain or shine.</b> All trains run in any weather and leave at the stated time; give yourself at least 15 minutes, 30 in December.</li>'
 '<li><b>Wheelchairs.</b> The railway says that because of its vintage equipment and building it is not handicap accessible right now, though volunteers will try to accommodate everyone. Call (440) 647-6660 or email sales@lwvry.org before you buy.</li>'
 '<li><b>Cameras are on.</b> By entering railway property you agree to be photographed or filmed for the association&rsquo;s advertising.</li>'
 '<li><b>Thank a volunteer.</b> The person checking your ticket gave up a weekend to be there, and the railway asks riders to let them know they are appreciated.</li></ul>'
 + panel + '</section>')

share = ('<aside class="amx amx-share lwx-share" aria-labelledby="amx-share-h" data-ke-skip><div><h2 id="amx-share-h">Taking the grandkids to Wellington?</h2><p>Send the family the last Santa Train times, the ticket pickup rule and the fares before someone books the wrong day.</p><div class="amx-share__b">'
 '<button type="button" class="amx-btn amx-btn--go" data-amx-share="native" hidden>Share</button><button type="button" class="amx-btn" data-amx-share="copy">Copy link</button>'
 + ''.join('<a class="amx-chip" data-amx-share="%s" data-ke-skip data-no-rbo%s href="#">%s</a>' % (k, '' if k in ('sms', 'email') else ' target="_blank" rel="noopener"', n)
           for k, n in [('sms', 'Text'), ('whatsapp', 'WhatsApp'), ('facebook', 'Facebook'), ('pinterest', 'Pinterest'), ('email', 'Email'), ('x', 'X'), ('threads', 'Threads'), ('bluesky', 'Bluesky'), ('reddit', 'Reddit')]) +
 '</div></div></aside>')

def S(href, label): return '<li><a href="%s" target="_blank" rel="noopener">%s<span class="rtt-sr"> (opens in a new tab)</span></a></li>' % (href, label)
src = ('<details class="rtt-post__box rtt-mu-src"><summary class="rtt-post__box-k">Sources</summary><ul>'
 + S(LW + '/', 'Lorain &amp; West Virginia Railway home page')
 + S(LW + '/santa-trains', 'Santa Train 2026')
 + S(LW + '/train-rides', '2026 train schedule and ticket information')
 + S(LW + '/tickets', 'Purchase tickets and policies')
 + S(LW + '/about-us', 'About us: the original L&amp;WV and the founding of the LSRA')
 + S(LW + '/about-9', 'More info and FAQ')
 + S(LW + '/our-equipment', 'Our equipment')
 + S(LW + '/the-station', 'The station')
 + S(LW + '/the-l-wv-project', 'The L&amp;WV Project map')
 + S(LW + '/copy-of-our-equipment', 'News: donation of track material, March 30, 2025')
 + S(LW + '/contacts', 'Contacts')
 + S(LW + '/video', 'Video: 2018 Santa Trains')
 + S('https://www.facebook.com/lwvrailway', 'Lorain &amp; West Virginia Railway on Facebook')
 + '</ul><p>Dates, fares, policies, equipment and history from the railway&rsquo;s own pages, checked December 8, 2026. Photos from lwvry.org, credited to the railway and the photographers it names.</p></details>')

# ---------- FAQ ----------
faqs = [
 ('Is the Wellington Santa Train still running in 2026?', 'Yes, for one more weekend. After November 28 and 29 and December 5 and 6, the last 2026 Santa Trains run Saturday December 12 at 12:30, 2:00, 3:30, 5:00 and 6:30 pm and Sunday December 13 at 12:30, 2:00, 3:30 and 5:00 pm, from 46485 State Route 18. More on <a href="' + RIDE + '">our Wellington Santa Train page</a>.'),
 ('How much is the Lorain &amp; West Virginia Santa Train?', 'Checked December 8, 2026: $25.70 for adults, $18.92 for children under 12 and for seniors 60 and over, and $5.65 for infants under 2. Everyone needs a ticket, and the online seller adds a convenience fee.'),
 ('What happens on the Santa Train?', 'You board a decorated train that runs at most about 1.5 miles north, then backs up to the station, roughly 3 miles in 30 to 45 minutes. The trip includes a visit with Santa, and every child under 12 gets a reindeer bell.'),
 ('How do I buy Lorain &amp; West Virginia Railway tickets?', 'Through the Purchase Tickets link on lwvry.org, which goes to Etix. Tickets for each event go on sale 30 to 60 days ahead. Santa Train tickets are online only; June caboose ride tickets are sold only at the station that day. You must collect your tickets at the station office before boarding.'),
 ('Where does the Lorain &amp; West Virginia Railway leave from?', 'Every train leaves the Wellington station at 46485 State Route 18, Wellington, Ohio 44090. PO Box 3 is the mailing address only. The station building is a 19th-century freight depot moved from Oberlin in the late 1990s.'),
 ('Is there parking at the Wellington train station?', 'Yes, the railway&rsquo;s own aerial photo shows a lot right next to the station. Arrive 15 to 30 minutes early to park and pick up tickets, since trains leave on time.'),
 ('How long is the train ride in Wellington?', 'Most event rides run about 35 to 50 minutes and go roughly 2 miles north before returning, because track work blocks the line beyond that. The Santa Train is 30 to 45 minutes, and the Pumpkin Patch Limited takes 1 to 1.5 hours with its pumpkin stop. The railway&rsquo;s FAQ notes its longest trips reach about 4.5 miles.'),
 ('Can you ride in the caboose?', 'Yes, on most event trains a caboose ticket is sold beside the coach ticket, for example $22.60 instead of $16.95 for an adult on Fall Foliage trips. On the Saturday before Father&rsquo;s Day the heritage caboose rides cost $12 for adults and $5 for children 12 and under.'),
 ('Is the Lorain &amp; West Virginia Railway wheelchair accessible?', 'No. The railway says its vintage equipment and building are not handicap accessible at this time, although its volunteers try to accommodate everyone. Call (440) 647-6660 or email sales@lwvry.org to talk it through before buying.'),
 ('Are Lorain &amp; West Virginia tickets refundable?', 'No. Tickets are non-refundable and valid only for the date and time printed on them. If the railway cancels a ride itself, it refunds your money or lets you exchange for another time.'),
 ('What locomotive does the Lorain &amp; West Virginia Railway use?', 'L&amp;WV No. 101, an E8A built by EMD in 1950 for the Chicago &amp; North Western, later used by Metra and the Wisconsin &amp; Southern. It came to Wellington in 1997. The coaches are early 1950s Pullman cars from the Long Island Rail Road.'),
 ('What is the history of the Lorain &amp; West Virginia Railway?', 'It was built in 1906 by the Wheeling &amp; Lake Erie and the Wabash to serve the steel mill in Lorain. Mergers drained its traffic, a 1960s washout split it, and the Norfolk &amp; Western moved to abandon it in 1977. Volunteers formed the Lake Shore Railway Association in 1979, bought the southern 7.8 miles in 1991 and ran their first trains in 1993.'),
 ('What is the Lake Shore Railway Association?', 'The all-volunteer 501(c)(3) nonprofit, formed in 1979, that owns and runs the Lorain &amp; West Virginia Railway. You can join through the membership application on lwvry.org or by emailing membership@lwvry.org, and members are celebrated at the June heritage day.'),
 ('Is there a Lorain &amp; West Virginia Railway map?', 'Yes. The L&amp;WV Project page on lwvry.org has a map of the whole old line from Wellington north past Pittsfield, Oberlin and Amherst to Lorain, showing which parts the association, the Ohio Turnpike and Norfolk Southern own, and how far the track is rebuilt (to Hughes Road near Pittsfield). We show it on this page in the history section.'),
 ('What do riders say about the Lorain &amp; West Virginia Railway?', 'The best place to read recent rider comments and see photos from each event is the railway&rsquo;s Facebook page, Lorain &amp; West Virginia Railway, where the volunteers also post news first. Expect a short, homespun volunteer ride in 1950s cars, not a polished attraction.'),
 ('What other trains run near Wellington, Ohio?', 'The Northern Ohio Railway Museum is about 19 miles east. The Mad River &amp; NKP Railroad Museum in Bellevue and the Orrville Railroad Heritage Society are each about 33 miles away, and both run Santa rides in December, as does the Cuyahoga Valley Scenic Railroad about 36 miles away.'),
]
faq_html = '<div class="rtt-post__faq">' + ''.join('<details id="faq-%d"><summary>%s</summary><p>%s</p></details>' % (i + 1, q, a) for i, (q, a) in enumerate(faqs)) + '</div>'
nf = len(faqs)
faq = '<h2 id="faq">Lorain &amp; West Virginia Railway: <em>%d things families ask</em></h2>' % nf + faq_html
route = cut(org, '<nav class="rtt-route-crumb"', '</nav>')

# ---------- structured data ----------
def plain(s):
    s = re.sub(r'<[^>]+>', '', s)
    for k, v in (('&rsquo;', '’'), ('&ldquo;', '“'), ('&rdquo;', '”'), ('&amp;', '&'), ('&eacute;', 'é')): s = s.replace(k, v)
    return s
g = ld['@graph']
OP = PU + '#operator'
def offer(name, price, url):
    return {'@type': 'Offer', 'name': name, 'price': '%.2f' % price, 'priceCurrency': 'USD', 'url': url}
FULL = [WX % 'a09d39575ecf44749d214cfb99a28e5d', WX % 'f431a2d2b6f140928c9327c1e5d6bb30', P_SANTA[0]]
for x in g:
    t = x.get('@type')
    if t == 'FAQPage':
        x['mainEntity'] = [{'@type': 'Question', '@id': PU + '#faq-%d' % (i + 1), 'name': plain(q), 'acceptedAnswer': {'@type': 'Answer', 'text': plain(a)}} for i, (q, a) in enumerate(faqs)]
    elif x.get('@id') == PU + '#museum':
        x['description'] = plain(re.search(r'<p class="rtt-post__lede">(.*?)</p>', top).group(1))
        x['priceRange'] = '$5 to $34'
        x['telephone'] = '+1-440-647-6660'
        x['openingHoursSpecification'] = [
            {'@type': 'OpeningHoursSpecification', 'name': 'Santa Train', 'dayOfWeek': 'Saturday', 'opens': '12:30', 'closes': '19:15', 'validFrom': '2026-12-12', 'validThrough': '2026-12-12'},
            {'@type': 'OpeningHoursSpecification', 'name': 'Santa Train', 'dayOfWeek': 'Sunday', 'opens': '12:30', 'closes': '17:45', 'validFrom': '2026-12-13', 'validThrough': '2026-12-13'}]
        x['amenityFeature'] = [{'@type': 'LocationFeatureSpecification', 'name': n, 'value': v} for n, v in [
            ('Wheelchair accessible', False), ('Caboose seating', True), ('Parking beside the station', True)]]
        x['additionalProperty'] = [{'@type': 'PropertyValue', 'name': n, 'value': v} for n, v in [
            ('Operator', 'Lake Shore Railway Association, all-volunteer 501(c)(3) nonprofit founded 1979'),
            ('Santa Train 2026', 'November 28, 29, December 5, 6, 12, 13; Saturdays 12:30, 2:00, 3:30, 5:00, 6:30 pm; Sundays 12:30, 2:00, 3:30, 5:00 pm'),
            ('Santa Train fares', 'Adults $25.70; children under 12 and seniors 60+ $18.92; infants under 2 $5.65'),
            ('Fall Foliage fares', 'Adults $16.95 coach, $22.60 caboose'),
            ('Pumpkin Patch Limited fares', 'Adults $25.42 coach, $33.90 caboose, pumpkin included'),
            ('Railroad Heritage caboose rides', 'Adults $12, children 12 and under $5, sold at the station on the day'),
            ('Locomotive', 'L&WV 101, EMD E8A built 1950 for the Chicago & North Western')]]
        x['image'] = FULL
    elif t == 'WebPage':
        x['dateModified'] = '2026-12-08'; x['lastReviewed'] = '2026-12-08'
    elif t == 'BlogPosting':
        x['dateModified'] = '2026-12-08'
assert any(x.get('@id') == PU + '#museum' for x in g)
g.append({'@type': 'TouristTrip', '@id': PU + '#santa-train', 'name': 'Santa Train on the Lorain & West Virginia Railway',
          'description': 'A 30 to 45 minute ride on a decorated train from Wellington, about 1.5 miles north and back, with a visit from Santa and a reindeer bell for every child under 12. November 28 and 29, December 5 and 6, and December 12 and 13, 2026.',
          'provider': {'@id': OP}, 'touristType': 'Families with young children', 'image': P_SANTA[0],
          'offers': [offer('Adult', 25.70, ETIX), offer('Child under 12', 18.92, ETIX), offer('Senior 60 and over', 18.92, ETIX), offer('Infant under 2', 5.65, ETIX)]})
g.append({'@type': 'TouristTrip', '@id': PU + '#fall-foliage', 'name': 'Fall Foliage train', 'description': 'October weekend rides at 1:30 pm, about 2 miles north of Wellington and back in 35 to 50 minutes.',
          'provider': {'@id': OP}, 'touristType': 'Families', 'offers': [offer('Adult coach', 16.95, LW + '/train-rides'), offer('Adult caboose', 22.60, LW + '/train-rides')]})
g.append({'@type': 'TouristTrip', '@id': PU + '#pumpkin-patch-limited', 'name': 'L&WV Pumpkin Patch Limited', 'description': 'An October train into the woods of southern Lorain County to the railway pumpkin patch, where riders pick a pumpkin to keep; 1 to 1.5 hours.',
          'provider': {'@id': OP}, 'touristType': 'Families with young children', 'offers': [offer('Adult coach, pumpkin included', 25.42, LW + '/train-rides'), offer('Adult caboose, pumpkin included', 33.90, LW + '/train-rides')]})
g.append({'@type': 'VideoObject', '@id': PU + '#video-santa-2018', 'name': 'L&WV RY 2018 Santa Train', 'description': 'Video of the Lorain & West Virginia Railway Santa Train in 2018 by Frank Walko.',
          'thumbnailUrl': 'https://i.ytimg.com/vi/S0zqMaR_e-U/hqdefault.jpg', 'uploadDate': '2018-12-31', 'embedUrl': 'https://www.youtube-nocookie.com/embed/S0zqMaR_e-U', 'contentUrl': 'https://www.youtube.com/watch?v=S0zqMaR_e-U'})
assert not any(x.get('@type') == 'Event' for x in g)
ldj = '<script type="application/ld+json">' + json.dumps(ld, ensure_ascii=False).replace('</', '<\\/') + '</script>'

# ---------- css / js ----------
css = amx_css.replace('</style>',
 '.rtt-post.rtt-post.amx-page .amx-tbl td:last-child{white-space:normal;min-width:180px}'
 '.amx-share.lwx-share{grid-template-columns:1fr!important}'
 '.rtt-post.rtt-post.amx-page .amx-ph img{width:100%;height:auto}'
 '.rtt-post.rtt-post.amx-page .lwx-board>li>b{min-width:120px}.rtt-post.rtt-post.amx-page .amx-ph.lwx-tall{max-width:440px;margin-left:auto;margin-right:auto}'
 '.rtt-post.rtt-post.amx-page .lwx-vid__f{position:relative;aspect-ratio:16/9;background:#231c19}'
 '.rtt-post.rtt-post.amx-page .lwx-vid__f iframe{position:absolute;inset:0;width:100%;height:100%;border:0}'
 '.rtt-post.rtt-post.amx-page .rtt-mp-contact__list li>span+span{font-weight:400}'
 '</style>')
js = amx_js
js = re.sub(r'NAMES=\{[^}]*\}', lambda m: 'NAMES=' + json.dumps(NAMES, ensure_ascii=False), js, count=1)
old_ut = 'var U="https://www.rallytakesthetrain.com/museums/arkansas-and-missouri-railroad-springdale",T="Arkansas & Missouri Railroad: train rides from Springdale and Van Buren, cars and fares"'
assert old_ut in js
js = js.replace(old_ut, 'var U="%s",T="Lorain & West Virginia Railway, Wellington: Santa Train times, fares and caboose rides"' % PU)
for a_, b_ in [('museum:"arkansas-missouri"', 'museum:"lorain-west-virginia"'), ('item_id:"arkansas-missouri"', 'item_id:"lorain-west-virginia"'),
               ('city:"Springdale"', 'city:"Wellington"'), ('b.set("city","Springdale")', 'b.set("city","Wellington")'),
               ('state:"Arkansas"', 'state:"Ohio"'), ('b.set("state","Arkansas")', 'b.set("state","Ohio")'),
               ('b.set("gate_version","amx-1")', 'b.set("gate_version","lwv-wellington-amx-1")'),
               ('b.set("ride_id","ar-springdale")', 'b.set("ride_id","oh-wellington")'), ('ride:"ar-springdale"', 'ride:"oh-wellington"'),
               ('b.set("railroad","Arkansas & Missouri Railroad")', 'b.set("railroad","Lorain & West Virginia Railway")'), ('b.set("town","Springdale")', 'b.set("town","Wellington")'),
               ('"Pick at least one trip."', '"Choose at least one train."'), ('"The trips, cars and fares for the A&M train: "', '"Wellington Santa Train times and fares: "'),
               ('if(window.__amx)return;window.__amx=1;', 'if(window.__lwx)return;window.__lwx=1;')]:
    assert a_ in js, a_
    js = js.replace(a_, b_)
for bad in ('arkansas', 'Arkansas', 'Springdale', 'A&M', 'ar-springdale', '"amx-1"'):
    assert bad not in js, bad

body = (top +
 '<div class="rtt-post rtt-mu-page rtt-mp amx-page rtt-mp-adult">' + toc + xmas + story + depot + roster_sec + cars + year + kids + before + near + share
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
