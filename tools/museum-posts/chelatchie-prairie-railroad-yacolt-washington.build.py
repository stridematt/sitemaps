# Chelatchie Prairie Railroad (Yacolt WA), Dec 8 2026 (agent 2): A&M (amx) design, RULE ZERO + RULE ONE.
# Original: no kids mode, not Museum Verified. Kept: crumb, badges, highlights, panel, passport + share row, Don't miss, Only here,
# volunteers, nearby, more links, claim, sources, crosslinks, every true fact. Removed: flip book, Bring Rally along, coloring, Amazon.
import json, re, html as H, os
D = os.path.dirname(os.path.abspath(__file__))
R = lambda f: open(os.path.join(D, f)).read()
ORIG = R('orig.html')
SLUG = 'chelatchie-prairie-railroad-yacolt-washington'
U = 'https://www.rallytakesthetrain.com/museums/' + SLUG
SR = '<span class="rtt-sr"> (opens in a new tab)</span>'
T = 'https://tickets.bycx.org'
RIDE = '/christmas-train-rides/washington/christmas-santa-train-yacolt'
IMG = T + '/image/catalog/'
PH_SANTA = IMG + 'Christmas/Santa%20diesel6.jpg'; PH_CAB = IMG + 'Caboose/Caboose%20Riders.jpg'; PH_STEAM = IMG + 'steam_trestle.jpg'
CREDIT = 'Photo: Chelatchie Prairie Railroad.'
bk = lambda u, label, k, cls='amx-btn amx-btn--go': f'<a class="{cls}" href="{u}" target="_blank" rel="noopener" data-ke-skip data-no-rbo data-amx-book="{k}">{label}{SR}</a>'
al = lambda k, label='Email me when 2027 seats open', cls='amx-btn': f'<button type="button" class="{cls}" data-amx-alert="{k}">{label}</button>'
ext = lambda u, t, cls='amx-link': f'<a class="{cls}" href="{u}" target="_blank" rel="noopener">{t}{SR}</a>'
def xtrip(n, unit, h, k, body, act, cls='amx-trip'):
    return f'<li class="{cls}"><div class="amx-trip__n"><b>{n}</b><span>{unit}</span></div><div class="amx-trip__b"><h3>{h}</h3><p class="amx-trip__k">{k}</p>{body}<div class="amx-trip__act">{act}</div></div></li>'
def fig(src, alt, cap, w, h):
    return (f'<figure class="amx-ph"><img src="{src}" alt="{alt}" width="{w}" height="{h}" loading="lazy" decoding="async">'
            f'<figcaption>{cap} <span>{CREDIT}</span></figcaption></figure>')

# ---------------------------------------------------------------- head
crumb = re.search(r'<nav class="rtt-mp-crumb"[\s\S]*?</nav>', ORIG).group(0)
row = ORIG[ORIG.index('<p class="rtt-mp-row">'):]
row = row[:row.index('</p>') + 4]
assert 'rtt-mu-pass' in row and len(re.findall(r'<p[ >]', row)) == 1
HL = ('<ul class="rtt-mp-hl" role="list"><li>All-volunteer railroad</li><li>Station in downtown Yacolt</li><li>Line chartered in 1887</li>'
      '<li>Runs May through December</li><li>Santa trains on December weekends</li><li>Rock tunnel at Moulton Falls</li></ul>')
head = (f'<div class="rtt-post rtt-mu-page rtt-mp" id="rtt-mp-{SLUG}" data-slug="{SLUG}" data-st="WA">\n' + crumb
 + '<p class="rtt-post__meta"><span>Yacolt, Washington &middot; Updated December 8, 2026 &middot; 12 min read</span></p>'
 + '<p class="rtt-mu-badges"><span class="rtt-mu-tag rtt-mu-tag--hr">Heritage railroad with a museum</span><span class="rtt-mu-tag rtt-mu-tag--x">Train rides</span><span class="rtt-mu-tag rtt-mp-status">Santa trains through December 20 (all sold out); 2027 season from May</span></p>'
 + '<p class="rtt-post__lede">The Chelatchie Prairie Railroad is the volunteer crew that keeps trains running on a piece of Vancouver&rsquo;s first railroad, chartered in 1887. From the little station in Yacolt, in the foothills of Mount St. Helens, their diesels climb above the Lewis River and through a rock tunnel on weekends from May to December, with Santa waiting at Moulton Station in the last month.</p>'
 + HL + row + '</div>\n')

# ---------------------------------------------------------------- 1. Christmas
DATES = [('November 28 and 29', True), ('December 5 and 6', True), ('December 12 and 13', False), ('December 19 and 20', False)]
board = ('<div class="amx-tbl cp-board"><table><caption class="rtt-sr">Christmas Santa Train weekends in 2026 and their status on December 8, 2026</caption>'
 '<thead><tr><th scope="col">Weekend</th><th scope="col">Runs each day</th><th scope="col">Status on December 8</th></tr></thead><tbody>'
 + ''.join(f'<tr{" class=cp-past" if past else ""}><th scope="row">{d}</th><td>9, 11, 1 and 3</td><td>{"Already ran" if past else "Every run sold out"}</td></tr>' for d, past in DATES)
 + '</tbody></table></div>')
xmas = ('<section class="rtt-mp-sec amx amx-trips" id="christmas" aria-labelledby="cp-xmas-h"><h2 id="cp-xmas-h">Santa waits at Moulton Station</h2>'
 '<p>On December weekends the volunteers call their trains Christmas Special Trains, and the plan is simple and old-fashioned. The diesel pulls out of Yacolt and climbs to a hillside ledge with a long view down to the Lewis River, then goes straight through the solid rock tunnel the railroad&rsquo;s builders cut at Moulton Falls in 1901. At Moulton Station the train stops, and everyone steps off for warm cider, cocoa and hot coffee while Santa hands each child a gift. Bring a camera for that part; then it is back aboard for the ride home.</p>'
 + fig(PH_SANTA, 'Santa Claus waving from a covered wooden station platform beside a blue diesel locomotive among tall firs', 'Santa on the platform beside the train.', 2347, 1496)
 + '<ol class="amx-list" role="list">'
 + xtrip('1&frac34;', 'hours, round trip', f'<a href="{RIDE}">Christmas Santa Train</a>', 'Saturdays and Sundays, November 28 to December 20, 2026 &middot; 9:00 am, 11:00 am, 1:00 pm and 3:00 pm &middot; Yacolt station, 207 N Railroad Ave',
   '<p>Tickets are $24 for adults, $23 for seniors 60 and up and $18 for youth 3 to 12; a lap child under 3 rides free. The cars have both indoor and outdoor seats, but indoor seats are limited, so dress as if you will spend the ride in the open December air. Arrive at the station 30 minutes before your train to collect tickets.</p>'
   '<p class="amx-trip__fare">Status on December 8, 2026: the ticket site shows all four runs on December 12, 13, 19 and 20 as sold out.</p>',
   bk(T + '/tickets/Christmas', 'See the Christmas ticket page', 'christmas-tickets') + f'<a class="amx-link" href="{RIDE}">Our Yacolt Santa Train guide</a>', 'amx-trip amx-trip--xmas')
 + '</ol>'
 '<h3 class="amx-h3">Every December seat is taken</h3>' + board
 + '<p class="amx-note">The printed 2026 schedule lists Christmas trains at 9:30 am, noon and 2:30 pm, but the ticket site sells four runs a day at 9, 11, 1 and 3. Go by the time on your ticket. Every run left in 2026 was sold out when we checked on December 8.</p>'
 '<ul class="amx-dos" role="list">'
 '<li><b>Still want a train this December?</b> Up I-5 in Chehalis, the <a href="/christmas-train-rides/washington/polar-express-train-ride-chehalis">Chehalis-Centralia Polar Express</a> is listed as sold out too, though a few single seats showed on its booking calendar on December 8. Or try the <a href="/christmas-train-rides/washington/steam-into-christmas-the-holiday-timber-train-elbe">Holiday Timber Train in Elbe</a> or the rest of <a href="/blog/christmas-train-ride-washington">our Washington Christmas train guide</a>.</li>'
 '<li><b>Plan for next year early.</b> Holiday weekends are the railroad&rsquo;s most popular dates. Get a note from us when 2027 tickets appear. ' + al('christmas-2027', 'Email me when 2027 Santa Train tickets open', 'amx-link') + '</li>'
 '<li><b>Christmas events nearby.</b> Tree lightings and Santa visits around Vancouver are on <a href="/christmas-events/washington">our Washington Christmas events page</a>.</li></ul>'
 '<p class="amx-note">Schedule, fares, ride length and arrival rule from the railroad&rsquo;s Christmas ticket listings and printed 2026 schedule, checked December 8, 2026.</p></section>')

# ---------------------------------------------------------------- 2. History
OWN = [('1887', 'Vancouver, Klickitat &amp; Yakima', 'Incorporated with a million dollars of funding, L. M. Hidden as vice-president; built only to Brush Prairie.'),
       ('November 25, 1897', 'Portland, Vancouver &amp; Yakima', 'Bought out of bankruptcy; within four months it hauls 50,000 board feet of logs a day to Vancouver.'),
       ('1903', 'Washington Railway &amp; Navigation Co.', 'A merger that lasted three and a half months.'),
       ('November 11, 1903', 'Northern Pacific', 'Starts daily passenger service to Yacolt; a one-way ticket to Vancouver costs $1.07.'),
       ('1948 to 1950', 'Harbor Plywood, then the Longview, Portland &amp; Northern', 'Harbor Plywood finishes the extension to Chelatchie Prairie; the LP&amp;N buys it and later the rest of the line from the NP.'),
       ('March 1981', 'Chelatchie Prairie Railroad', 'Three Vancouver businessmen buy the line after the mill closes in 1979 and give it today&rsquo;s name.'),
       ('After 1984', 'Clark County', 'The owners file to abandon and tear up the track in January 1984; the county buys it and leases it to operators, first the Lewis and Clark Railroad.'),
       ('1998 to today', 'BYCX volunteers', 'Community volunteers rebuild Moulton Falls to Chelatchie Prairie and restart excursions on May 26, 2001, on track the Portland Vancouver Junction Railroad leases from the county.')]
story = ('<section class="rtt-mp-sec amx" id="story" aria-labelledby="cp-story-h"><h2 id="cp-story-h">The railroad that never reached Yakima</h2>'
 '<p>Once the transcontinental lines were finished, Vancouver wanted a railroad of its own, and the first person to act was L. M. Hidden, a businessman who farmed, made bricks, ran a hotel and helped found the Clark County Fair Association. A family story the railroad itself calls unverified says a picnic at Moulton Falls, among timber that thick, sold Hidden and his friends on the idea. What is on record is that on July 8, 1886 he and five associates left Vancouver to survey a route to Yakima, where he hoped for wheat, timber and maybe coal, and came back a month later sure it could be built.</p>'
 '<p>The Clark County Register announced the Vancouver, Klickitat &amp; Yakima on September 22, 1887 as Vancouver&rsquo;s first railroad, with a million dollars in funding and Hidden as vice-president. Work began on January 31, 1888 and the first locomotive arrived in Vancouver on December 20 that year. The dream was to cross Klickitat Pass and meet the Great Northern and a Canadian line at Yakima. The rails got as far as Brush Prairie. A depression drained the money, and on November 25, 1897 the bankrupt company was sold and renamed the Portland, Vancouver &amp; Yakima.</p>'
 '<p>The new owners went for logs. Within four months they were moving 50,000 board feet a day into Vancouver; in November 1898 they raised their stock from $50,000 to $250,000 to push on toward Chelatchie Prairie, and by September 1901 four work camps were laying track toward Yacolt while crews dug a 300-foot tunnel at Moulton Falls, between the Lewis River and Battle Ground. That tunnel is the one the Santa train runs through today.</p>'
 '<h3 class="amx-h3">A fire, a boom and a town written off</h3>'
 '<p>In the dry September of 1902 a fire that started near Bonneville burned for ten days through the hills toward Yacolt. The wind turned and spared the town, but by the time the fire died near Mount St. Helens it had done about 13 million dollars of damage, much of it to Weyerhaeuser timber. Weyerhaeuser based a huge salvage operation in Yacolt through its Clarke County Timber Company and Twin Falls Logging Company, whose logging trains ran through the burned woods. The railroad reached Yacolt in 1903 and the town boomed; the Vancouver Independent told readers to keep an eye on Yacolt and Battle Ground. Passengers had ridden in cabooses, on freight cars and even on the engine until the Northern Pacific added a daily coach.</p>'
 '<p>The salvage was finished by 1910 and green timber ran out by the mid-1920s. On December 4, 1929, Weyerhaeuser&rsquo;s general manager George S. Long wrote that Yacolt was absolutely dead, with no promise of a future life. The Northern Pacific kept running log trains for small operators, down to one a week by the mid-1940s, until Harbor Plywood finished the long-planned extension to Chelatchie Prairie in 1948. International Paper, parent of the Longview, Portland &amp; Northern, built a large lumber and plywood plant there in 1960, and in the late 1950s an NP log train still left Kelso at 7 am, stopped at Battle Ground for the crew&rsquo;s lunch, reached Yacolt at 12:30 and was home by 7:45 pm.</p>'
 '<h3 class="amx-h3">Owners, from Hidden to Clark County</h3>'
 '<dl class="amx-roster cp-own">' + ''.join(f'<div><dt><b>{y}</b><span>{n}</span></dt><dd>{t}</dd></div>' for y, n, t in OWN) + '</dl>'
 '<p>When the mill closed in 1979 the whole line went up for sale. The 1981 owners ran it for freight and passengers until January 1984, when they filed to abandon it and sell the rails, ties and 340 acres of right of way. Clark County bought it instead. Years of hard winters, little maintenance and changing operators left the track, bridges and buildings north of Battle Ground in poor shape, until a group of community volunteers formed in 1998 to turn it into a working historical railroad. With the county&rsquo;s help they restored the track from Moulton Falls to Chelatchie Prairie, ran their first excursion on May 26, 2001, and are still working toward service back to Battle Ground. The line was operated for years as a Northern Pacific branch and by the Longview, Portland &amp; Northern before passing through several operators in the 1980s and 1990s.</p>'
 + fig(PH_STEAM, 'A small black steam locomotive lettered Crossett Western pulling an open car full of riders across a wooden trestle in the forest', 'The railroad&rsquo;s steam locomotive, the former Crossett-Western No. 10, on a trestle.', 773, 257)
 + '<p>The railroad also owns a steam locomotive, the former Crossett-Western No. 10. It is not in service: it needs the federally required 15-year overhaul, and the volunteers have raised money for it through a public fundraiser linked from their ticket site. ' + ext('https://www.gofundme.com/f/bring-back-clark-county039s-steam-loco', 'The steam locomotive fundraiser') + '</p>'
 '</section>'
 '<aside class="rtt-mp-unique amx-only" aria-labelledby="only-here"><p class="rtt-mp-unique__k">Only here</p><h2 id="only-here">A piece of Vancouver&rsquo;s first railroad, still in use</h2><p>The line traces back to the Vancouver, Klickitat and Yakima, which the railroad&rsquo;s history calls Vancouver&rsquo;s first railroad. It is still owned by Clark County and still carries trains, now run entirely by volunteers for visitors.</p></aside>')

dm = re.search(r'<div class="rtt-mp-dm">[\s\S]*?</ol></div>', ORIG).group(0)
OLDDM = 'from late November through mid December'
assert OLDDM in dm
dm = dm.replace(OLDDM, 'from late November through December 20')
ride = ('<section class="rtt-mp-sec amx" id="museum" aria-labelledby="cp-ride-h"><h2 id="cp-ride-h">Out of Yacolt and into the hills</h2>'
 '<p>A visit is the ride itself; there is no indoor museum to tour. Trains board at the station on North Railroad Avenue in downtown Yacolt, the end of the line crews raced to reach in 1901 and 1902, and run through the evergreen forest, rolling hills and farmland of north Clark County on the old logging line toward Moulton Falls, then come back. Regular trips are pulled by diesels and sold as Diesel Excursions. You can ride in the red cabooses, in coaches or on the open car, and along the way you pass a beaver pond and the approach to the bridge over the East Fork of the Lewis River, country that once fed logs to the Columbia River ports.</p>'
 + fig(PH_CAB, 'Passengers walking beside two red cabooses stopped in a forest clearing under a blue sky', 'Riders stretch their legs beside the red cabooses at a station stop.', 960, 720)
 + '<aside class="amx amx-dm" aria-label="Don&rsquo;t miss on the Chelatchie Prairie">' + dm + '</aside></section>')

# ---------------------------------------------------------------- 3. Other rides
WKS = [('May 9 and 10', 'Mother&rsquo;s Day Weekend', '11:00, 12:30 and 2:00', True), ('May 30 and 31', 'Here Comes Summer Weekend', 'Noon and 2:30', False), ('June 6 and 7', 'June Weekend', 'Noon and 2:30', False),
       ('June 20 and 21', 'Father&rsquo;s Day Weekend', '11:00, 1:00 and 3:00', True), ('July 4', '4th of July Special Run, all tickets $10', '1:00, 2:30 and 4:00', False), ('July 5', '4th of July Weekend', 'Noon and 2:30', False),
       ('July 18 and 19', 'Train Robbery Weekend', 'Noon and 2:30', True), ('August 1 and 2', 'Mid Summer Weekend', 'Noon and 2:30', False), ('August 15 and 16', 'Train Robbery Take 2', 'Noon and 2:30', True),
       ('August 29 and 30', 'Late Summer Weekend', 'Noon and 2:30', False), ('September 12 and 13', 'September Run', 'Noon and 2:30', False), ('October 3 and 4', 'Fall Begins Run', 'Noon and 2:30', False),
       ('October 17 and 18', 'Fall Leaves Run', 'Noon and 2:30', True), ('October 24 and 25', 'Headless Horseman Halloween Run', '9:30, noon and 2:30', True), ('November 14 and 15', 'Patriot&rsquo;s Weekend Diesel Run', 'Noon and 2:30', False)]
yr = ('<div class="amx-tbl cp-board"><table><caption class="rtt-sr">Chelatchie Prairie Railroad 2026 printed schedule, May to November</caption><thead><tr><th scope="col">2026 dates</th><th scope="col">Run</th><th scope="col">Departures</th></tr></thead><tbody>'
 + ''.join(f'<tr><th scope="row">{d}</th><td>{n}{" <small>special event fare</small>" if sp else ""}</td><td>{t}</td></tr>' for d, n, t, sp in WKS) + '</tbody></table></div>')
trips = ('<section class="rtt-mp-sec amx amx-trips" id="rides" aria-labelledby="cp-rides-h"><h2 id="cp-rides-h">Mother&rsquo;s Day to Patriot&rsquo;s Weekend on the diesel</h2>'
 '<p>The railroad runs May through December on set weekends, not every week. The 2027 schedule was not posted on December 8, 2026, so here is how 2026 went, from the railroad&rsquo;s printed schedule. Expect a similar shape next year.</p>'
 + yr +
 '<ol class="amx-list" role="list">'
 + xtrip('2', 'runs a day, most weekends', 'Diesel Excursion', 'Weekends May to November &middot; usually noon and 2:30 pm',
   '<p>The everyday trip into the woods toward Moulton Falls and back, with the open car, the cabooses and the coaches to choose from. Summer and early fall weekends carry names like Here Comes Summer, Fall Begins and Fall Leaves, the last one timed for the autumn color.</p><p class="amx-trip__fare">2026 diesel fare: adults $22, military and seniors 60+ $21, youth 3 to 12 $16, lap child under 3 free.</p>', al('diesel'))
 + xtrip('2', 'robbery weekends', 'Train Robbery Weekends', 'Mid July and mid August',
   '<p>Two weekends a summer the train gets held up. The visitor bureau has listed staged holdups among the railroad&rsquo;s special events for years, and in 2026 they ran July 18 and 19 and again August 15 and 16.</p><p class="amx-trip__fare">Special event fare: $24, $23 and $18.</p>', al('robbery'))
 + xtrip('3', 'runs, last October weekend', 'Headless Horseman Halloween Run', 'October 24 and 25 in 2026 &middot; 9:30 am, noon and 2:30 pm',
   '<p>The railroad&rsquo;s resident Headless Horseman rides along. That weekend adds an extra morning train at 9:30.</p><p class="amx-trip__fare">Special event fare: $24, $23 and $18.</p>', al('halloween'))
 + xtrip('$10', 'every ticket, July 4', '4th of July Special Run', 'July 4 &middot; 1:00, 2:30 and 4:00 pm',
   '<p>In 2026 the railroad marked America&rsquo;s 250th with a flat $10 fare for every rider on Independence Day.</p><p class="amx-trip__fare">One day only; the rest of that weekend used diesel fares.</p>', al('july4'))
 + '</ol>'
 '<h3 class="amx-h3">Diesel fare or special-event fare</h3>'
 '<div class="amx-tbl"><table><caption class="rtt-sr">Chelatchie Prairie Railroad 2026 fares from the printed schedule</caption><thead><tr><th scope="col">Fare</th><th scope="col">Adult</th><th scope="col">Senior</th><th scope="col">Youth</th><th scope="col">Who</th></tr></thead><tbody>'
 '<tr><th scope="row">Diesel excursion</th><td>$22</td><td>$21</td><td>$16</td><td>Senior fare covers military and 60+; youth 3 to 12</td></tr>'
 '<tr><th scope="row">Special events</th><td>$24</td><td>$23</td><td>$18</td><td>Mother&rsquo;s and Father&rsquo;s Day, robberies, Fall Leaves, Halloween, Christmas</td></tr>'
 '<tr><th scope="row">July 4 special</th><td>$10</td><td>$10</td><td>$10</td><td>All tickets, one day</td></tr>'
 '</tbody></table></div>'
 '<p>Under 3 ride free on a lap on every train. The railroad also quotes charter rates; ask at (360) 686-3559. Fares, charter rates and schedules are subject to change, the schedule notes.</p></section>')

SEASONS = [('christmas-2027', 'Christmas Santa Train 2027', True), ('diesel', 'Diesel Excursions 2027', False), ('robbery', 'Train Robbery weekends', False), ('halloween', 'Headless Horseman run', False), ('july4', '4th of July run', False)]
NAMES = {'christmas-2027': 'Yacolt Christmas Santa Train 2027', 'christmas-tickets': 'Yacolt Christmas Santa Train 2026 tickets', 'diesel': 'Chelatchie Prairie Diesel Excursions 2027',
         'robbery': 'Chelatchie Prairie Train Robbery 2027', 'halloween': 'Chelatchie Prairie Headless Horseman 2027', 'july4': 'Chelatchie Prairie July 4 2027'}
year = ('<section class="rtt-mp-sec amx amx-year" id="year" aria-labelledby="cp-year-h"><h2 id="cp-year-h">How a Yacolt year runs</h2>'
 '<ul class="amx-cal" role="list"><li><b>May</b><span>Season opens around Mother&rsquo;s Day.</span></li><li><b>Summer</b><span>Diesel weekends, two robbery weekends and a July 4 special.</span></li>'
 '<li><b>October</b><span>Fall Begins, Fall Leaves and the Headless Horseman on the last weekend.</span></li><li><b>Mid November</b><span>Patriot&rsquo;s Weekend, the last of the fall color.</span></li>'
 '<li><b>Thanksgiving to Christmas</b><span>Christmas Special Trains every weekend, four runs a day.</span></li></ul>'
 '<form class="amx-alert" id="ticket-alerts" novalidate aria-labelledby="cp-alert-h"><h3 id="cp-alert-h">Get a note when Yacolt tickets appear</h3><p>Choose the trains you care about. One email when each goes on sale.</p>'
 '<fieldset><legend class="rtt-sr">Trains to hear about</legend>' + ''.join(f'<label><input type="checkbox" name="s" value="{k}"{" checked" if c else ""}><span>{l}</span></label>' for k, l, c in SEASONS) + '</fieldset>'
 '<div class="amx-alert__row"><label class="rtt-sr" for="amx-email">Your email</label><input id="amx-email" type="email" autocomplete="email" inputmode="email" placeholder="you@example.com" required><button type="submit" class="amx-btn amx-btn--go"><span>Send me the note</span></button></div>'
 '<p class="amx-alert__err" role="alert"></p><p class="amx-alert__fine">Rally Takes the Train sends these, not the BYCX volunteers, and only for the trains you chose. Unsubscribe in one click. <a href="/privacy">Privacy policy</a></p><p class="amx-alert__ok" role="status" hidden></p></form></section>')

# ---------------------------------------------------------------- 4. Kids, before, nearby, share
kids = ('<section class="rtt-mp-sec amx" id="kids" aria-labelledby="cp-kids-h"><h2 id="cp-kids-h">Which Yacolt train for which child</h2>'
 '<ul class="amx-age" role="list"><li><b>Under 3</b><span>Free on a lap. The Santa train, at about an hour and three quarters with a warm stop in the middle, is the gentlest choice.</span></li>'
 '<li><b>Preschool to age 8</b><span>Santa at Moulton Station in December, or a summer diesel run where they can ride the open car and watch for the beaver pond.</span></li>'
 '<li><b>Ages 8 and up</b><span>A Train Robbery weekend or the Headless Horseman in October, with the tunnel as the bonus.</span></li>'
 '<li><b>Train-mad teens</b><span>The volunteers welcome new members for track work, car and locomotive maintenance, train crew and the ticket office.</span></li></ul>'
 '<ul class="amx-dos" role="list"><li><b>Count on cold.</b> Indoor seats are limited, and in December most of the ride may be outside.</li><li><b>Ask about restrooms and access.</b> The railroad posts no details on restrooms aboard or wheelchair access, so call before you book.</li></ul></section>')

panel = ORIG[ORIG.index('<div class="rtt-mp-panel">'):ORIG.index('<p class="rtt-mp-row">')]
assert panel.count('<div') == panel.count('</div>')
for a, b in [('<div class="rtt-mp-panel">', '<div class="rtt-mp-panel amx-glance">'),
             ('<dd>Priced per trip; see the online ticket listing</dd>', '<dd>2026 diesel excursions $22 adults, $21 military and seniors 60+, $16 youth 3 to 12; special events and Christmas $24, $23, $18; under 3 free</dd>'),
             ('<dd>Headless Horseman Halloween Train, Patriot&#x27;s Weekend Run, Christmas Santa Train</dd>', '<dd>Mother&#x27;s and Father&#x27;s Day weekends, Train Robbery weekends, July 4 special, Fall Leaves, Headless Horseman Halloween Run, Patriot&#x27;s Weekend, Christmas Santa Train</dd>'),
             ('checked October 19, 2026. Confirm before you go.', 'checked December 8, 2026. Confirm before you go.')]:
    assert a in panel, a
    panel = panel.replace(a, b, 1)
before = ('<section class="rtt-mp-sec amx" id="before" aria-labelledby="cp-before-h"><h2 id="cp-before-h">The drive up Rock Creek Road</h2>'
 '<ul class="amx-dos" role="list">'
 '<li><b>Allow 35 to 40 minutes from I-5.</b> Leave the freeway at exit 11 (Battle Ground, 219th Street, SR 502) and follow SR 502 east for 5.9 miles. Turn left on SR 503 for 5.6 miles, then right on Rock Creek Road at the brown sign for Lucia Falls and Moulton Falls, and stay on it 11.3 miles into Yacolt; the road changes name, but keep going.</li>'
 '<li><b>Where to stop.</b> The station is on Railroad Avenue just south of Yacolt Road; park on the north side of Yacolt Road, just west of the tracks. Use the 207 N Railroad Ave address in your GPS, not the Battle Ground PO box.</li>'
 '<li><b>Arrive 30 minutes early</b> to pick up tickets at the station.</li>'
 '<li><b>Buy online.</b> Every run is listed by date on the ticket site and added to a cart. Questions go to (360) 686-3559 or the ticket site&rsquo;s contact form.</li>'
 '<li><b>Dress in layers.</b> The line runs through hills and forest, and seasons here are cool well into spring and fall.</li></ul>'
 + panel + '</section>')
vol = ('<section class="rtt-mp-sec amx" id="help" aria-labelledby="cp-help-h"><h2 id="cp-help-h">An all-volunteer crew in north Clark County</h2>'
 '<p>The excursions are run by BYCX, short for Battle Ground, Yacolt and Chelatchie Prairie, an all-volunteer organization, on a line that Clark County owns and the Portland Vancouver Junction Railroad leases. Men and women are welcome to join for track work, car and locomotive maintenance, train crew or the ticket office. Every ticket sold helps keep the trains running, and the railroad&rsquo;s Facebook page is the best place to follow schedules and ask about helping out.</p></section>')

near = re.search(r'<section class="rtt-mp-sec rtt-rv" aria-labelledby="nearby">[\s\S]*?</section>', ORIG).group(0)
share = (f'<aside class="amx amx-share" aria-labelledby="cp-share-h" data-ke-skip><img src="{PH_CAB}" alt="Red cabooses stopped in a forest clearing with riders walking alongside" width="960" height="720" loading="lazy" decoding="async"><div><h2 id="cp-share-h">Who else is coming on the train?</h2><p>Pass along the Santa Train status, the summer weekends and the drive from I-5.</p><div class="amx-share__b"><button type="button" class="amx-btn amx-btn--go" data-amx-share="native" hidden>Share</button><button type="button" class="amx-btn" data-amx-share="copy">Copy link</button>'
 + ''.join(f'<a class="amx-chip" data-amx-share="{k}" data-ke-skip data-no-rbo{"" if k in ("sms", "email") else " target=" + chr(34) + "_blank" + chr(34) + " rel=" + chr(34) + "noopener" + chr(34)} href="#">{l}</a>' for k, l in [("sms", "Text"), ("whatsapp", "WhatsApp"), ("facebook", "Facebook"), ("pinterest", "Pinterest"), ("email", "Email"), ("x", "X"), ("threads", "Threads"), ("bluesky", "Bluesky"), ("reddit", "Reddit")])
 + '</div></div></aside>')

more = re.search(r'<div class="rtt-route-more">[\s\S]*?</div>', ORIG).group(0)
claim = re.search(r'<div class="rtt-post__box rtt-post__box--sky rtt-mp-claim">[\s\S]*?</div>', ORIG).group(0)
x0 = ORIG.index('<!-- rtt-crosslinks -->'); x1 = ORIG.index('<!-- /rtt-crosslinks -->') + len('<!-- /rtt-crosslinks -->')
xl = ORIG[x0:x1]
src = re.search(r'<details class="rtt-post__box rtt-mu-src">[\s\S]*?</details>', ORIG).group(0)
src = src.replace('</ul>', ''.join(f'<li><a href="{u}" target="_blank" rel="noopener">{t}{SR}</a></li>' for u, t in [
    (T + '/tickets/Christmas', 'Chelatchie Prairie Railroad: Christmas Trains tickets'), (T + '/BYCX%202026-Schedule.pdf', 'Chelatchie Prairie Railroad: printed 2026 schedule and fares'),
    (T + '/history', 'Chelatchie Prairie Railroad: History'), (T + '/locate', 'Chelatchie Prairie Railroad: How to Find Us'),
    ('https://www.gofundme.com/f/bring-back-clark-county039s-steam-loco', 'Fundraiser for the Crossett-Western No. 10 overhaul')]) + '</ul>', 1)
OLD = 'Everything on this page comes from the museum&rsquo;s own website and social pages and, for history, Wikipedia, checked October 19, 2026.'
assert OLD in src
src = src.replace(OLD, 'Dates, fares, ride length and directions come from the railroad&rsquo;s ticket site and printed 2026 schedule, checked December 8, 2026. History comes from the railroad&rsquo;s own history page, with Wikipedia for background. First written October 19, 2026. Photos are the railroad&rsquo;s own, from its ticket site.')

FAQ = [
 ('Is the Yacolt Christmas train sold out?', 'Yes, for 2026. On December 8 the railroad&rsquo;s ticket site showed every run on December 12, 13, 19 and 20 as sold out, at all four times. The trains run every weekend from the Saturday after Thanksgiving, so watch for 2027 tickets in the fall.'),
 ('What is the Chelatchie Prairie Christmas train like?', 'The Christmas Santa Train climbs above the Lewis River, goes through a solid rock tunnel and stops at Moulton Station, where riders get warm cider, cocoa and coffee and Santa has a gift for each child. The trip takes about 1 hour and 45 minutes, with indoor and outdoor seats.'),
 ('How much are Chelatchie Prairie Railroad tickets?', 'Christmas and other special event trains in 2026 were $24 for adults, $23 for military and seniors 60 and up and $18 for youth 3 to 12. Regular diesel excursions were $22, $21 and $16. A lap child under 3 rides free, and every ticket on July 4 was $10.'),
 ('How do I buy Chelatchie Prairie Railroad tickets?', 'Online at tickets.bycx.org, where each run is listed by date under Diesel Excursion or Christmas Trains and you add it to a cart. If you have trouble ordering, call (360) 686-3559 or use the contact form on the ticket site. Collect tickets at the station 30 minutes before departure.'),
 ('What times does the Yacolt Santa train leave?', 'The ticket site sells four runs each Saturday and Sunday, at 9:00 and 11:00 am and 1:00 and 3:00 pm. The printed 2026 schedule shows 9:30 am, noon and 2:30 pm instead, so go by the time on your ticket.'),
 ('Is there a Christmas train near Vancouver, WA?', 'Yes. The Chelatchie Prairie Railroad&rsquo;s Christmas Santa Train leaves from Yacolt, about 35 to 40 minutes from I-5 north of Vancouver, on weekends from late November to December 20. For 2026 it is sold out; the Chehalis-Centralia Polar Express and the Holiday Timber Train in Elbe are the next nearest in Washington.'),
 ('Where is the Chelatchie Prairie Railroad station?', 'At 207 N Railroad Ave in Yacolt, Washington 98675, just south of Yacolt Road, with parking on the north side of Yacolt Road west of the tracks. From I-5 take exit 11, SR 502 east, SR 503 north and Rock Creek Road into Yacolt. Do not drive to the Battle Ground PO box.'),
 ('What is the Chelatchie Prairie Railroad schedule?', 'The railroad runs May through December on set weekends. In 2026 that meant 15 weekends from Mother&rsquo;s Day to Patriot&rsquo;s Weekend, mostly at noon and 2:30 pm, then Christmas trains every weekend from November 28 to December 20. The 2027 schedule was not posted on December 8, 2026.'),
 ('Does the Chelatchie Prairie Railroad do a Halloween train?', 'Yes. The Headless Horseman Halloween Run with the railroad&rsquo;s resident Horseman runs on the last weekend of October; in 2026 it ran October 24 and 25 at 9:30 am, noon and 2:30 pm, at special event fares.'),
 ('Does the Chelatchie Prairie Railroad have a train robbery?', 'Yes. In 2026 there were two Train Robbery weekends, July 18 and 19 and August 15 and 16, with trains at noon and 2:30 pm at special event fares.'),
 ('What kind of train is the Chelatchie Prairie Railroad?', 'Regular trips and Santa trains are pulled by diesel locomotives and sold as Diesel Excursions, with cabooses, coaches and an open car. The railroad also owns a steam engine, the former Crossett-Western No. 10, which needs its federally required 15-year overhaul before it can run again.'),
 ('What route does the Chelatchie Prairie Railroad take?', 'Trains leave Yacolt and run through the forests, hills and farmland of north Clark County on the old logging line toward Moulton Falls, passing the rock tunnel and the approach to the East Fork Lewis River bridge, then return. Christmas trains stop at Moulton Station.'),
 ('Is there a Chelatchie Prairie Railroad trail?', 'The railroad&rsquo;s own site is about train rides and does not describe a walking trail along the line. Clark County owns the railroad and its right of way, so ask the county about walking near the tracks or parks such as Moulton Falls. Stay off active track, since trains still run here.'),
 ('Who runs the Chelatchie Prairie Railroad?', 'BYCX, an all-volunteer group that formed in 1998 and restarted excursions on May 26, 2001. Clark County owns the railroad and right of way, and the Portland Vancouver Junction Railroad leases the line from the county.'),
 ('What is the history of the Chelatchie Prairie Railroad?', 'It began as the Vancouver, Klickitat and Yakima, incorporated in 1887 as Vancouver&rsquo;s first railroad. It reached Brush Prairie, went broke and was sold in 1897 as the Portland, Vancouver and Yakima, which reached Yacolt in 1903. It later served as a Northern Pacific branch and was operated by the Longview, Portland and Northern.'),
 ('Why was the railroad to Yacolt built?', 'Timber. L. M. Hidden and his partners saw the forests around Moulton Falls and the route to Yakima as a source of logs, wheat and maybe coal. Within months of the 1897 sale the railroad was carrying 50,000 board feet of logs a day, and after the 1902 Yacolt fire Weyerhaeuser ran its salvage logging from the town.'),
 ('Is the Chelatchie Prairie Railroad good for young kids?', 'Yes, especially the Santa train with its warm stop at Moulton Station, or a summer run on the open car. Children under 3 ride free on a lap. The railroad does not post restroom or accessibility details, so families with toddlers or a wheelchair should call (360) 686-3559 first.'),
 ('Is the Chelatchie Prairie Railroad on Facebook?', 'Yes, as Chelatchie Prairie Railroad (BYCX) in Yacolt, where the volunteers post photos, schedule updates and news during the season. You can message the page or call (360) 686-3559 with questions.'),
 ('What other train attractions are near the Chelatchie Prairie Railroad?', 'Portland is about 27 to 28 miles away, with the Oregon Rail Heritage Center, the Washington Park and Zoo Railway and the city&rsquo;s vintage trolley collection. The Willamette Shore Trolley is about 33 miles away, and the Mount Hood Railroad in Hood River is about 45 miles from Yacolt.'),
]
strip_t = lambda s: re.sub(r'\s+', ' ', H.unescape(re.sub(r'<[^>]+>', '', s))).strip()
faq = f'<h2 id="faq">Chelatchie Prairie Railroad: <em>{len(FAQ)} questions from riders</em></h2><div class="rtt-post__faq">' + ''.join(f'<details id="faq-{i+1}"><summary>{q}</summary><p>{a}</p></details>' for i, (q, a) in enumerate(FAQ)) + '</div>'
toc = '<nav class="rtt-post__toc" aria-label="On this page"><p>On this page</p><ol>' + ''.join(f'<li><a href="#{a}">{b}</a></li>' for a, b in [
    ('christmas', 'Christmas Santa Train'), ('story', 'Vancouver&rsquo;s first railroad'), ('museum', 'The ride'), ('rides', 'Weekends and fares'),
    ('year', 'Calendar and alerts'), ('kids', 'Trains by age'), ('before', 'Getting there'), ('nearby', 'Nearby'), ('faq', 'Questions')]) + '</ol></nav>'

ld = json.loads(re.search(r'<script type="application/ld\+json">([\s\S]*?)</script>', ORIG).group(1))
LEDE = 'All-volunteer railroad in Yacolt, Washington, running diesel excursions and the Christmas Santa Train on a line chartered in 1887 as Vancouver&rsquo;s first railroad.'
LEDE = H.unescape(LEDE)
PL = {"@type": "Place", "name": "Chelatchie Prairie Railroad station, Yacolt", "address": {"@type": "PostalAddress", "streetAddress": "207 N Railroad Ave", "addressLocality": "Yacolt", "addressRegion": "WA", "postalCode": "98675", "addressCountry": "US"}}
def trip(key, name, desc, offers, dur, url):
    return {"@type": "TouristTrip", "@id": f"{U}#trip-{key}", "name": name, "description": desc, "touristType": "Families", "itinerary": PL, "url": url, "duration": dur,
            "offers": [{"@type": "Offer", "name": n, "price": p, "priceCurrency": "USD", "url": url, **({"availability": "https://schema.org/SoldOut"} if so else {})} for n, p, so in offers]}
TT = [trip('santa', 'Christmas Santa Train, Yacolt', 'About 1 hour 45 minutes: views of the Lewis River, a solid rock tunnel and a stop at Moulton Station for cider, cocoa, coffee and a gift from Santa for each child; Saturdays and Sundays November 28 to December 20, 2026 at 9, 11, 1 and 3. Sold out for 2026.',
           [('Adult', 24, True), ('Senior 60+', 23, True), ('Youth 3 to 12', 18, True)], 'PT1H45M', T + '/tickets/Christmas'),
      trip('diesel', 'Diesel Excursion', 'Weekend diesel excursion from Yacolt through north Clark County forest toward Moulton Falls, May to November.',
           [('Adult, 2026', 22, False), ('Military and senior 60+, 2026', 21, False), ('Youth 3 to 12, 2026', 16, False)], None, T + '/tickets/diesel')]
for t in TT:
    if t['duration'] is None: del t['duration']
museum_id = None
for n in ld['@graph']:
    t = n.get('@type'); ts = t if isinstance(t, list) else [t]
    if 'WebPage' in ts:
        n['dateModified'] = '2026-12-08'; n['lastReviewed'] = '2026-12-08'; n['description'] = LEDE
    if 'BlogPosting' in ts:
        n['dateModified'] = '2026-12-08T17:00:00-08:00'; n['description'] = LEDE
    if n.get('@id', '').endswith('#museum') or 'Museum' in ts:
        museum_id = museum_id or n.get('@id')
        if n.get('@id') != museum_id: continue
        n['description'] = LEDE; n['priceRange'] = '$10 to $24'; n['telephone'] = '+1-360-686-3559'
        n['additionalProperty'] = [p for p in n.get('additionalProperty', []) if p.get('name') not in ('Admission', 'Train fares')] + [
            {"@type": "PropertyValue", "name": "Diesel excursion fares 2026", "value": "$22 adults, $21 military and seniors 60+, $16 youth 3 to 12, under 3 free"},
            {"@type": "PropertyValue", "name": "Special event and Christmas fares 2026", "value": "$24 adults, $23 military and seniors 60+, $18 youth 3 to 12, under 3 free"},
            {"@type": "PropertyValue", "name": "Operator", "value": "BYCX all-volunteer group; line owned by Clark County"}]
        n['subjectOf'] = (n.get('subjectOf') if isinstance(n.get('subjectOf'), list) else ([n['subjectOf']] if n.get('subjectOf') else [])) + [{"@id": x['@id']} for x in TT]
    if 'FAQPage' in ts:
        n['mainEntity'] = [{"@type": "Question", "@id": f"{U}#faq-{i+1}", "url": f"{U}#faq-{i+1}", "name": strip_t(q), "answerCount": 1, "acceptedAnswer": {"@type": "Answer", "url": f"{U}#faq-{i+1}", "text": strip_t(a)}} for i, (q, a) in enumerate(FAQ)]
assert museum_id
for t in TT: t['provider'] = {"@id": museum_id}
ld['@graph'] += TT
assert not [x for x in ld['@graph'] if x.get('@type') == 'Event']
LD = '<script type="application/ld+json">' + json.dumps(ld, ensure_ascii=False).replace('</', '<\\/') + '</script>'

CSS = R('amsrc/amx.css'); FONT = R('amsrc/font.html')
RCSS = R('amsrc/repair.css').replace('rtt-mp-arkansas-and-missouri-railroad-springdale', 'rtt-mp-' + SLUG).replace('amx-repair-css', 'amx-repair-css-cpr')
RCSS = re.sub(r'[^{}]*(?:rtt-mp-rally|rtt-s1|rtt-look-inside)[^{}]*\{[^{}]*\}', '', RCSS)
P = '.rtt-post.rtt-post.amx-page '
EXTRA = ('<style id="amx-cpr-css">' + P + 'figure.amx-ph{margin:22px 0!important;padding:0!important}'
 + P + 'figure.amx-ph img{display:block;width:100%!important;height:auto!important;max-height:460px;object-fit:cover;border-radius:0!important;margin:0!important}'
 + P + 'figure.amx-ph figcaption{margin:6px 0 0!important;font-size:13px!important;color:#6b5f55!important}'
 + P + 'figure.amx-ph figcaption span{display:block;font-size:12px}'
 + P + '.amx-share img{object-fit:cover}' + P + 'button.amx-link{border:0!important;background:none!important;padding:0!important;cursor:pointer}'
 + P + '.cp-board td,' + P + '.cp-board td:nth-child(2),' + P + '.cp-board td:nth-child(3){font:600 14px/1.4 "Nunito",sans-serif!important;font-stretch:100%!important;white-space:normal!important;color:#231c19!important;text-align:left!important}'
 + P + '.cp-board td small{display:block;font-size:12px;color:#8c1005;font-weight:700}'
 + P + '.cp-board thead th{color:#f8f4ee!important}' + P + '.cp-board tr.cp-past th,' + P + '.cp-board tr.cp-past td{opacity:.55}'
 + P + '.cp-own dt b{white-space:nowrap}'
 + P + '#christmas .amx-trip__n span,' + P + '#rides .amx-trip__n span{font-size:12px;max-width:110px;line-height:1.2}'
 + '@media (max-width:600px){' + P + '.cp-board th,' + P + '.cp-board td{padding:8px 6px!important}}</style>')
JS = R('amsrc/amx.js')
JS = re.sub(r'NAMES=\{[^}]*\}', 'NAMES=' + json.dumps(NAMES, ensure_ascii=False), JS, count=1)
for a, b in [('https://www.rallytakesthetrain.com/museums/arkansas-and-missouri-railroad-springdale', U),
             ('Arkansas & Missouri Railroad: train rides from Springdale and Van Buren, cars and fares', 'Chelatchie Prairie Railroad: Yacolt Santa Train, weekends and fares'),
             ('"arkansas-missouri"', '"chelatchie-prairie"'), ('"amx-1"', '"amx-cpr-1"'), ('"ar-springdale"', '"wa-yacolt"'),
             ('"Arkansas & Missouri Railroad"', '"Chelatchie Prairie Railroad"'), ('"Springdale"', '"Yacolt"'), ('"Arkansas"', '"Washington"')]:
    assert a in JS, a
    JS = JS.replace(a, b)
assert 'rkansas' not in JS and 'Springdale' not in JS

MAIN = '<div class="rtt-post rtt-mu-page rtt-mp amx-page">'
NEW = (head + MAIN + toc + xmas + story + ride + trips + year + kids + before + vol + near + share + more + claim + src + faq
       + '<nav class="rtt-route-crumb" aria-label="Back"><a href="/museums/train-museums-washington"><span aria-hidden="true">&larr;</span> All train museums in Washington</a></nav>' + LD + '</div>\n' + xl + '\n' + FONT + CSS + RCSS + EXTRA + JS)
open(os.path.join(D, 'body.html'), 'w').write(NEW)
vis = re.sub(r'<(script|style)\b[\s\S]*?</\1>', ' ', NEW)
txt = H.unescape(re.sub(r'<[^>]+>', ' ', re.sub(r'<svg\b[\s\S]*?</svg>', ' ', vis)))
print('words', len(txt.split()), 'bytes', len(NEW), 'faq', len(FAQ))
print('bad', [w for w in ['—', '–', '!', 'magical', 'Magical', ' - ', 'amazon', 'Amazon', 'coloring', 'Barnes'] if w in txt], [w for w in ['rtt-s1', 'look-inside', 'rtt-mp-rally'] if w in NEW])
