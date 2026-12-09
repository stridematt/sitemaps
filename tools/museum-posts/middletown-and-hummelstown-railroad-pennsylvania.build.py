# Middletown & Hummelstown Railroad (Middletown PA), Dec 8 2026 (agent M): A&M (amx) design, RULE ZERO + RULE ONE.
# Original: no kids mode, not Museum Verified. Kept: crumb, badges, highlights, glance/contact panel, passport + share row,
# Don't miss, Only here, nearby (East Penn label fixed), more links, claim, sources, crosslinks, every true fact.
# Removed: flip book (rtt-s1), Bring Rally along, coloring box, Amazon card, Amazon sameAs in the Book node.
import json, re, html as H, os
D = os.path.dirname(os.path.abspath(__file__))
R = lambda f: open(os.path.join(D, f)).read()
ORIG = R('orig.html')
SLUG = 'middletown-and-hummelstown-railroad-pennsylvania'
U = 'https://www.rallytakesthetrain.com/museums/' + SLUG
SR = '<span class="rtt-sr"> (opens in a new tab)</span>'
S = 'https://www.mhrailroad.com'
RIDE = '/christmas-train-rides/pennsylvania/middletown-and-hummelstown-railroad-holiday-trains'
TAGS = 'asn=fhdn&amp;asn-ref=rallytakesthetrain-usd&amp;ref=rallytakesthetrain-usd'
SANTA, POLAR, GIFT = 94130, 94131, 311847
def fh(pk, avail=None, cal=False):
    tail = f'availability/{avail}/book/' if avail else ('calendar/2026/12/' if cal else '')
    return f'https://fareharbor.com/embeds/book/mhrailroad/items/{pk}/{tail}?full-items=yes&amp;flow=no&amp;{TAGS}'
FH_ALL = f'https://fareharbor.com/embeds/book/mhrailroad/?full-items=yes&amp;{TAGS}'
FS = lambda h, w=1600: f'https://cdn.filestackcontent.com/rotate=deg:exif/resize=width:{w}/{h}'
WP = S + '/wp-content/uploads/'
CR_FH = 'Photo: Middletown &amp; Hummelstown Railroad, via its FareHarbor booking page.'
CR_WP = 'Photo: Middletown &amp; Hummelstown Railroad, from mhrailroad.com.'
fhb = lambda u, label, k, cls='amx-btn amx-btn--go': f'<a class="{cls}" href="{u}" target="_blank" rel="noopener sponsored" data-ke-skip data-no-rbo data-amx-book="{k}">{label}{SR}</a>'
fhl = lambda u, t: f'<a href="{u}" target="_blank" rel="noopener sponsored" data-ke-skip data-no-rbo>{t}{SR}</a>'
ext = lambda u, t, cls='amx-link': f'<a class="{cls}" href="{u}" target="_blank" rel="noopener">{t}{SR}</a>'
al = lambda k, label, cls='amx-btn': f'<button type="button" class="{cls}" data-amx-alert="{k}">{label}</button>'
def xtrip(n, unit, h, k, body, act, cls='amx-trip'):
    return f'<li class="{cls}"><div class="amx-trip__n"><b>{n}</b><span>{unit}</span></div><div class="amx-trip__b"><h3>{h}</h3><p class="amx-trip__k">{k}</p>{body}<div class="amx-trip__act">{act}</div></div></li>'
def fig(src, alt, cap, w, h, credit=CR_FH):
    return (f'<figure class="amx-ph"><img src="{src}" alt="{alt}" width="{w}" height="{h}" loading="lazy" decoding="async">'
            f'<figcaption>{cap} <span>{credit}</span></figcaption></figure>')
def one(s, a, b):
    assert s.count(a) == 1, (s.count(a), a[:90]); return s.replace(a, b)

# ---------------------------------------------------------------- head (kept pieces from the original top)
crumb = re.search(r'<nav class="rtt-mp-crumb"[\s\S]*?</nav>', ORIG).group(0)
row = ORIG[ORIG.index('<p class="rtt-mp-row">'):]
row = row[:row.index('</p>') + 4]
assert 'rtt-mu-pass' in row and len(re.findall(r'<p[ >]', row)) == 1
badges = re.search(r'<p class="rtt-mu-badges">[\s\S]*?</p>', ORIG).group(0)
badges = one(badges, 'Milk &amp; Honey Express and special event trains on posted 2026 dates',
             'Santa&rsquo;s Surprise Train and Polar Bear Express through December 20, 2026; 2027 timetable not posted yet')
hl = re.search(r'<ul class="rtt-mp-hl"[\s\S]*?</ul>', ORIG).group(0)
hl = one(hl, '<li>11-mile narrated round trip</li>', '<li>11-mile narrated round trip on the Swatara</li>')
hl = one(hl, '<li>Still hauls freight daily</li>', '<li>Freight without a break since 1976</li>')
LEDE_HTML = ('The Middletown &amp; Hummelstown Railroad is a working seven-mile freight short line in Dauphin County, Pennsylvania, that has also run passenger trains since 1986. '
  'Vintage Lackawanna coaches leave the 1891 station on Brown Street in Middletown for narrated rides beside Swatara Creek and the old Union Canal towpath, '
  'and every December Santa meets families on a daylight train and an after-dark run to the North Pole.')
head = (f'<div class="rtt-post rtt-mu-page rtt-mp" id="rtt-mp-{SLUG}" data-slug="{SLUG}" data-st="PA">\n' + crumb
 + '<p class="rtt-post__meta"><span>Middletown, Pennsylvania &middot; Updated December 8, 2026 &middot; 14 min read</span></p>'
 + badges + f'<p class="rtt-post__lede">{LEDE_HTML}</p>' + hl + row + '</div>\n')

# ---------------------------------------------------------------- 1. Christmas
SS = [('Sat', 'Dec 12', 1983372142), ('Sun', 'Dec 13', 1983372144), ('Sat', 'Dec 19', 1983372145), ('Sun', 'Dec 20', 1983372148)]
PB = [('Sat', 'Dec 12', None, '5:00 pm'), ('Sun', 'Dec 13', 1983372426, '5:00 pm'), ('Fri', 'Dec 18', 1983372870, '6:00 pm'), ('Sat', 'Dec 19', 1983372427, '5:00 pm'), ('Sun', 'Dec 20', 1983372443, '5:00 pm')]
def chip(dw, d, pk, item, t):
    if pk:
        return f'<a class="amx-chip mhr-open" href="{fh(item, pk)}" target="_blank" rel="noopener sponsored" data-ke-skip data-no-rbo data-amx-book="{"santa" if item == SANTA else "polar"}">{dw} {d}, {t}{SR}</a>'
    return f'<span class="amx-chip mhr-gone">{dw} {d}, {t}: not on the calendar</span>'
board = ('<dl class="amx-roster mhr-board">'
 '<div><dt><b>1:00 pm</b><span>Santa&rsquo;s Surprise Train</span></dt><dd><p class="mhr-chips">' + ''.join(chip(a, b, c, SANTA, '1 pm') for a, b, c in SS) + '</p></dd></div>'
 '<div><dt><b>After dark</b><span>Polar Bear Express</span></dt><dd><p class="mhr-chips">' + ''.join(chip(a, b, c, POLAR, t.replace(':00 ', ' ')) for a, b, c, t in PB) + '</p></dd></div></dl>')
xmas = ('<section class="rtt-mp-sec amx amx-trips" id="christmas" aria-labelledby="mhr-xmas-h"><h2 id="mhr-xmas-h">Daylight Santa or the after-dark Polar Bear</h2>'
 '<p>The M&amp;H runs two Christmas trains from the same platform, with the same 100-year-old coaches, the same fares and the same Santa. The difference is the clock. Santa&rsquo;s Surprise Train leaves at 1 pm, and Santa is already working his way down the aisle while the creek and the canal slide past in daylight. The Polar Bear Express leaves at 5 pm (6 pm on Friday, December 18), heads out in the dark &ldquo;to find Santa,&rdquo; and the conductor tells the children a Christmas story on the way. At the North Pole, Santa climbs aboard for the ride back to Middletown.</p>'
 '<p>On both trains every child from infancy through age 11 gets a gift from Santa, and the railroad suggests keeping a camera handy because he stops at each family. Cocoa and snacks are sold on board. The 2026 runs started November 28 and finish Sunday, December 20.</p>'
 + fig(FS('wAIRhLqRTasmAWxsIsS2'), 'Santa in a red suit leaning across the aisle of a vintage coach with yellow seats to hand a small white stuffed animal to a little girl, with tinsel along the windows', 'Santa makes his way seat by seat through the decorated coaches.', 2048, 1077)
 + '<ol class="amx-list" role="list">'
 + xtrip('1', 'pm departure', f'<a href="{RIDE}">Santa&rsquo;s Surprise Train</a>', 'Saturdays and Sundays, November 28 to December 20, 2026 &middot; 1:00 pm &middot; about 1&frac12; hours',
   '<p>The daylight choice, and the one for families with nappers or early bedtimes. Santa rides the whole trip rather than waiting at a stop, visiting each child with a gift. Pick up tickets inside the station by 12:30 pm; the train leaves on time and does not wait.</p>'
   '<p class="amx-trip__fare">2026 fares: $25 ages 12 and up, $20 ages 2 to 11, $7 for a child under 2 on a lap.</p>',
   fhb(fh(SANTA, cal=True), 'See open Santa&rsquo;s Surprise dates', 'santa') + f'<a class="amx-link" href="{RIDE}">Our Middletown holiday trains guide</a>', 'amx-trip amx-trip--xmas')
 + xtrip('2', 'hours to the North Pole', 'Polar Bear Express', 'Saturdays and Sundays at 5:00 pm, plus Friday, December 18 at 6:00 pm &middot; about 2 hours',
   '<p>The after-dark ride. The conductor reads a Christmas story on the way out, and the train stops at the North Pole so Santa can board with a gift for every child, infant through age 11, for the return trip. The railroad warns that these trains normally sell out weeks ahead. Pick up tickets in the station by 4:30 pm for a 5 pm train.</p>'
   '<p class="amx-trip__fare">2026 fares: $25 ages 12 and up, $20 ages 2 to 11, $7 for a child under 2 on a lap.</p>',
   fhb(fh(POLAR, cal=True), 'See open Polar Bear dates', 'polar') + al('christmas-2027', 'Email me when 2027 dates post', 'amx-link'), 'amx-trip amx-trip--xmas')
 + '</ol>'
 '<h3 class="amx-h3">Seats the booking calendar still showed</h3>'
 '<p>These are the departures still listed on the railroad&rsquo;s FareHarbor calendar on December 8, 2026. Tap one to pick seats for that train. The 5 pm Polar Bear Express on Saturday, December 12 had dropped off the calendar, which usually means it is full; call the railroad if you want to ask about it.</p>'
 + board
 + '<p class="amx-note">Dates, times and fares come from the railroad&rsquo;s 2026 brochure and its FareHarbor listings, checked December 8, 2026. FareHarbor does not show how many seats are left, so book sooner rather than later. All Santa train sales are final.</p>'
 + fig(FS('LVteLdRQQOiXyk73IlMK'), 'The red brick Middletown and Hummelstown Railroad station at dusk, its porch railings wrapped in garland and lights, with a snowman, a small tree and inflatable polar bears out front', 'The 1891 station dressed for the Santa trains. Tickets are picked up inside.', 1920, 1080)
 + '<ul class="amx-dos" role="list">'
 '<li><b>Book the whole party at once.</b> Reservations are required, seats are assigned at check-in, and the railroad says it may not be able to add people to your booking later.</li>'
 '<li><b>Leave the car seat in the car.</b> Car seats and baby carriers are not allowed aboard the Santa trains, and children under 2 must ride on a lap.</li>'
 '<li><b>Check in 30 minutes early.</b> The passenger agent seats everyone and may move parties to fit families together.</li>'
 '<li><b>Restrooms are in the station.</b> The single restroom in each historic coach is for emergencies only; at peak season the railroad adds portable toilets near the platform.</li>'
 '<li><b>Want another Santa train nearby?</b> Our <a href="/blog/christmas-train-ride-pennsylvania">Pennsylvania Christmas train guide</a> lists every ride in the state with dates, and <a href="/christmas-events/pennsylvania">Pennsylvania Christmas events for kids</a> covers the rest of the season. ' + al('christmas-2027', 'Tell me when 2027 Santa trains open', 'amx-link') + '</li></ul></section>')

# ---------------------------------------------------------------- 2. History
ERAS = [('1888', 'A company of neighbors', 'Local businessmen form the Middletown &amp; Hummelstown Railroad Company.'),
        ('1890', 'Seven miles of track', 'The line between the two boroughs is finished, following Swatara Creek.'),
        ('1890 to 1976', 'The Reading years', 'It belongs to the Philadelphia &amp; Reading, later the Reading Company, serving farms and industry along the creek.'),
        ('1976', 'On its own', 'The current M&amp;H takes over as an independent company, with one diesel locomotive and two employees, and keeps freight moving.'),
        ('1986', 'Passengers again', 'Tourist trains begin in restored Lackawanna coaches from the 1891 Middletown station.'),
        ('2011', 'Tropical Storm Lee', 'September floods wash out the northern approach to the bridge over the Swatara, a repair estimated at $250,000 to $300,000.'),
        ('2014', 'A transformer by rail', 'After track work north of the U.S. 322 crossing, a Norfolk Southern GP38-2 run by an M&amp;H crew delivers a transformer to the PPL substation on Fiddlers Elbow Road, the first since 1994.'),
        ('2025', 'Trolleys find new homes', 'York Railways car 162 goes to the Rockhill Trolley Museum in January, and a Rio de Janeiro tram to the Fox River Trolley Museum in March.')]
SVG = ('<figure class="amx-prof mhr-line" aria-labelledby="mhr-line-c"><svg viewBox="0 0 440 250" role="img" aria-labelledby="mhr-line-t mhr-line-d"><title id="mhr-line-t">The Middletown and Hummelstown line</title>'
 '<desc id="mhr-line-d">A sketch of the seven-mile line. It starts at the Middletown station and the Norfolk Southern interchange by way of Amtrak&rsquo;s Keystone Line, runs north beside Swatara Creek and the old Union Canal towpath, crosses the creek, passes Indian Echo Caverns, crosses U.S. Route 322 at grade and reaches the second Norfolk Southern interchange at Hummelstown on the former Reading Lebanon Valley Branch.</desc>'
 '<path d="M40 220 C 70 170 120 168 150 140 S 190 90 240 92 S 330 70 360 46 L 400 30" fill="none" stroke="#1f3326" stroke-width="10" stroke-opacity=".18" stroke-linecap="round"/>'
 '<path d="M40 220 C 70 170 120 168 150 140 S 190 90 240 92 S 330 70 360 46 L 400 30" fill="none" stroke="#231c19" stroke-width="3"/>'
 '<path d="M150 128v24M162 120v24" stroke="#8c1005" stroke-width="3"/><path d="M318 44l20 28" stroke="#b8862a" stroke-width="6"/>'
 '<g class="amx-svg-dot"><circle cx="40" cy="220" r="7"/><circle cx="240" cy="92" r="5"/><circle cx="400" cy="30" r="7"/></g>'
 '<g class="amx-svg-l"><text x="56" y="240">Middletown station</text><text x="56" y="221">NS via Keystone Line</text>'
 '<text x="172" y="160">Swatara bridge</text><text x="240" y="120" text-anchor="middle">Indian Echo Caverns</text>'
 '<text x="420" y="94" text-anchor="end">U.S. 322 crossing</text><text x="390" y="20" text-anchor="end">Hummelstown, NS</text></g>'
 '<g class="amx-svg-trip"><text x="16" y="132">Union Canal towpath</text></g></svg>'
 '<figcaption id="mhr-line-c">A sketch, not to scale: seven miles of track with a Norfolk Southern connection at each end. The narrated passenger ride is 11 miles round trip.</figcaption></figure>')
story = ('<section class="rtt-mp-sec amx" id="story" aria-labelledby="mhr-story-h"><h2 id="mhr-story-h">Freight first, passengers since 1986</h2>'
 '<p>Most tourist railroads are museums that happen to own some track. The M&amp;H is the other way around: a common-carrier freight railroad, reporting mark MIDH, that also runs passenger trains. Local businessmen chartered the original Middletown &amp; Hummelstown Railroad Company in 1888 and finished the line between the two Dauphin County boroughs in 1890. For most of the next 86 years it was a Reading property, first under the Philadelphia &amp; Reading and then the Reading Company, picking up and setting out cars for the mills and farms along Swatara Creek.</p>'
 '<h3 class="amx-h3">One diesel and two employees</h3>'
 '<p>When the Reading&rsquo;s railroad business wound down in 1976, the present company took over the seven miles as an independent short line with one diesel and two people. The railroad says freight has run without interruption ever since, and it describes itself as the small railroad with a big heart. Today it interchanges with Norfolk Southern at both ends: at Middletown by way of Amtrak&rsquo;s Keystone Line, and at Hummelstown on the former Reading Lebanon Valley Branch. Its crews are on call around the clock, it opened a new team track in the Middletown yard in December 2016, and it has won the short line industry&rsquo;s Jake Award for safety many years running. Passenger trains came back in 1986, and every dollar from the on-board snack bar still goes to preserving the old equipment.</p>'
 + SVG +
 '<h3 class="amx-h3">Twelve crossings a year and a washed-out bridge</h3>'
 '<p>Owning the whole line has not meant using all of it. U.S. Route 322, a four-lane highway, cuts across the track between Indian Echo Caverns and Hummelstown, and Wikipedia&rsquo;s history notes that PennDOT limited the M&amp;H to 12 crossings a year there, which the railroad says holds back its freight business. Until 2011 its trains regularly ran only as far north as Indian Echo Caverns. Then in September 2011 the floods from Tropical Storm Lee washed out the northern approach to the bridge over the Swatara. Even so, in January 2014 an M&amp;H crew took a leased Norfolk Southern locomotive across Route 322 to deliver a power transformer to the PPL substation on Fiddlers Elbow Road, the first transformer to arrive by rail there since 1994.</p>'
 '<dl class="amx-roster mhr-era">' + ''.join(f'<div><dt><b>{y}</b><span>{n}</span></dt><dd>{t}</dd></div>' for y, n, t in ERAS) + '</dl>'
 + fig(WP + '2015/03/IMG_3794-1024x768.jpg', 'A black and yellow Western Maryland diesel switcher numbered 151 pulling a string of tank cars past snowy fields under power line poles', 'Western Maryland No. 151, a 1956 Alco S-6, on a freight run. Freight is the M&amp;H&rsquo;s everyday work.', 1024, 768, CR_WP)
 + '</section>')

dm = re.search(r'<div class="rtt-mp-dm">[\s\S]*?</ol></div>', ORIG).group(0)
only = re.search(r'<aside class="rtt-mp-unique rtt-rv"[\s\S]*?</aside>', ORIG).group(0).replace('rtt-mp-unique rtt-rv', 'rtt-mp-unique amx-only')
ROSTER = [('No. 1', '1941 GE, built for the U.S. Army as No. 7272'), ('No. 2', '1955 GE from Standard Slag &amp; Stone, No. 46; the usual passenger engine'),
          ('No. 66', '1948 GE steeplecab from Kansas City Public Service'), ('No. 91', '1910 Canadian National 2-6-0 Mogul, out of service'),
          ('No. 151', '1956 Alco S-6 from the Western Maryland'), ('No. 1016', '1969 Alco T-6 from the Newburgh &amp; South Shore')]
ride = ('<section class="rtt-mp-sec amx" id="ride" aria-labelledby="mhr-ride-h"><h2 id="mhr-ride-h">What the narrator points out on the Swatara</h2>'
 '<p>Every M&amp;H trip starts at the 1891 station in Middletown, a red brick freight house later turned into a passenger depot, with a ticket window, a gift shop, modern ADA restrooms and a porch to wait on. The coaches are Delaware, Lackawanna &amp; Western cars that Pullman built between 1916 and 1920, high-roofed commuter coaches that later served the Erie Lackawanna and NJ Transit before coming here. A couple still wear Gettysburg lettering.</p>'
 '<p>Heading north toward Hummelstown, the train follows the towpath of the Union Canal, completed in 1827, and long stretches of the old canal bed are still visible beside the quiet creek. A live narrator covers the canal, the railroad and local lore, including the folklore of Horse Thief Cave. On the way back the crew walks through to chat and take questions, and the snack counter opens for light refreshments.</p>'
 + fig(WP + '2014/08/Mar2013-2rprsetc-044-1024x768.jpg', 'Three maroon and cream vintage passenger coaches with a red diesel at the far end, running along a grassy field below bare winter trees', 'The Lackawanna coaches on the line along Swatara Creek.', 1024, 768, CR_WP)
 + '<aside class="amx amx-dm" aria-label="Don&rsquo;t miss on the M&amp;H">' + dm + '</aside>'
 '<h3 class="amx-h3">The engines on the roster</h3>'
 '<p>Passenger trains are almost always pulled by No. 2, the 1955 General Electric diesel. The Alco S-6 and T-6 sometimes take a passenger run but usually handle freight to the Norfolk Southern connections, and the railroad may swap equipment as operating conditions require. Canadian National No. 91, built in 1910 by the Canadian Locomotive Company as CN 1013, is the famous one; the railroad lists it as out of service at this time, and Wikipedia describes it as being in its 1,472-day inspection and overhaul.</p>'
 '<dl class="amx-roster mhr-eng">' + ''.join(f'<div><dt><b>{a}</b></dt><dd>{b}</dd></div>' for a, b in ROSTER) + '</dl>'
 '<p>The rest of the collection includes a Lackawanna &ldquo;Boonton&rdquo; combine, the 1925 Pullman sleeper Orange State, a Pennsylvania Railroad baggage car, a 1904 Philadelphia &amp; Western flat car, Pacific Fruit Express and Railway Express Agency reefers, and two cabooses, one from the Central Railroad of New Jersey and one from the Lehigh Valley. The railroad&rsquo;s roster also still names nine trolleys from the South Brooklyn Railway, Brooklyn Rapid Transit, Philadelphia Rapid Transit, Philadelphia Suburban, Dallas Railway &amp; Terminal, York Railways and two Rio de Janeiro trams, but Wikipedia reports most have since been sold or donated, so do not count on seeing them.</p>'
 + only + '</section>')

# ---------------------------------------------------------------- 3. Other rides, fares, year
trips = ('<section class="rtt-mp-sec amx amx-trips" id="rides" aria-labelledby="mhr-rides-h"><h2 id="mhr-rides-h">Five everyday trains and a dining car calendar</h2>'
 '<p>Outside December the railroad no longer runs one train on a fixed timetable. Its 2026 brochure lists five regular rides on set dates from January to August, each with its own route and length, and every one needs a reservation. All of the 2026 dates have passed; the 2027 brochure is usually posted early in the year.</p>'
 + fig(WP + '2014/08/DSC_0107-1024x681.jpg', 'A red and white General Electric diesel numbered 2 coupled to maroon vintage coaches at a crossing signal on a sunny day', 'No. 2, the 1955 GE that pulls most passenger trains.', 1024, 681, CR_WP)
 + '<ol class="amx-list" role="list">'
 + xtrip('45', 'minutes', 'The M&amp;H Express', 'The basic ride along the towpath &middot; 2026 dates February to August',
   '<p>The everyday narrated trip up the Swatara in the 1920s coaches, known for years as the Milk &amp; Honey Express. The 2026 brochure lists it at 45 minutes; the railroad&rsquo;s schedule page and older descriptions call it an 11-mile round trip of about an hour.</p>'
   '<p class="amx-trip__fare">2026 fares: $21 ages 12 to 59, $17 seniors 60 and up, $13 ages 2 to 11, lap children under 2 free.</p>', al('regular-2027', 'Email me when 2027 rides open', 'amx-link'))
 + xtrip('95', 'minutes', 'Dillinger Express', 'The longest regular ride &middot; summer dates',
   '<p>The premium trip, named for founding member Wendell J. Dillinger, runs 1 hour and 35 minutes.</p>'
   '<p class="amx-trip__fare">2026 fares: $30 ages 12 to 59, $22 seniors 60 and up, $19 ages 2 to 11, lap children free.</p>', al('regular-2027', 'Alert me for the Dillinger Express', 'amx-link'))
 + xtrip('45', 'minutes', 'Keystone Station to Station', 'Through town to Amtrak, then up the creek',
   '<p>This one starts by rolling through Middletown to the Amtrak line, then turns up the Swatara to the Bumper Car House and back to the M&amp;H station.</p>'
   '<p class="amx-trip__fare">2026 fares: $21 ages 12 and up, $17 seniors 60 and up, $13 ages 2 to 11, lap children free.</p>', al('regular-2027', 'Alert me for Station to Station', 'amx-link'))
 + xtrip('70', 'minutes', 'Swatty Flyer and Cabin Fever', 'Narrated history ride; winter ride in a heated coach',
   '<p>The Swatty Flyer is a 1 hour 10 minute history run about the area, the canal and the railroad. Cabin Fever is the same length, aimed at restless January and February weekends, in a heated vintage coach.</p>'
   '<p class="amx-trip__fare">2026 fares: Swatty Flyer $23 ages 12 to 59, $19 seniors, $15 ages 2 to 11; Cabin Fever $20, $16 and $13. Lap children free on both.</p>', al('winter-2027', 'Alert me for Cabin Fever', 'amx-link'))
 + '</ol>'
 '<h3 class="amx-h3">Holiday and dining trains in 2026</h3>'
 '<ul class="amx-dos" role="list">'
 '<li><b>Easter Bunny Express, late March and early April.</b> The Easter Bunny brings a surprise for each child under 11 and poses for photos. $23 ages 12 and up, $19 ages 2 to 11, $6 lap.</li>'
 '<li><b>Tea Party Train (April) and High Tea Train (September).</b> Tea, scones, sandwiches and desserts at the table. $70, ages 13 and up.</li>'
 '<li><b>Mother&rsquo;s Day Dinner Train.</b> A hot meal and live music in the dining car; minimum age 4. $95 ages 12 and up, $60 ages 4 to 11, gratuity extra.</li>'
 '<li><b>Ice Cream Sundae Express, late May to August.</b> Sundaes from Middletown&rsquo;s own Jak Frost Frozen Desserts. $30 ages 12 and up, $25 ages 2 to 11, $6 lap. The caboose is not ADA accessible.</li>'
 '<li><b>Murder Mystery Dinner Trains.</b> March (with a St. Patrick&rsquo;s menu), September, October and early November; check in 5:30, depart 6 pm. $95, ages 12 and up, gratuity extra.</li>'
 '<li><b>Pumpkin Patch Express and Fall Foliage Train, October.</b> Children pick a pumpkin from the railroad&rsquo;s patch, and costumes are welcome but nothing scary ($24, $19 and $7 lap). The Fall Foliage run is an 11-mile ride of a little over an hour at the regular fares.</li>'
 '<li><b>Charters and groups.</b> School classes, daycares, senior groups and photo excursions book by phone at (717) 944-4435.</li></ul>'
 '<h3 class="amx-h3">The 2026 fare card</h3>'
 '<div class="amx-tbl"><table><caption class="rtt-sr">Middletown and Hummelstown Railroad 2026 fares by ride</caption><thead><tr><th scope="col">Ride</th><th scope="col">Adults</th><th scope="col">Seniors 60+</th><th scope="col">Ages 2 to 11</th><th scope="col">Notes</th></tr></thead><tbody>'
 '<tr><th scope="row">Santa&rsquo;s Surprise, Polar Bear</th><td>$25</td><td>$25</td><td>$20</td><td>Lap under 2 $7</td></tr>'
 '<tr><th scope="row">M&amp;H Express</th><td>$21</td><td>$17</td><td>$13</td><td>Adults 12 to 59</td></tr>'
 '<tr><th scope="row">Dillinger Express</th><td>$30</td><td>$22</td><td>$19</td><td>Adults 12 to 59</td></tr>'
 '<tr><th scope="row">Station to Station</th><td>$21</td><td>$17</td><td>$13</td><td>Adults 12 and up</td></tr>'
 '<tr><th scope="row">Swatty Flyer</th><td>$23</td><td>$19</td><td>$15</td><td>Adults 12 to 59</td></tr>'
 '<tr><th scope="row">Cabin Fever</th><td>$20</td><td>$16</td><td>$13</td><td>Heated coach</td></tr>'
 '</tbody></table></div>'
 '<p>On the regular rides only, military members, veterans, first responders and seniors 60 and up get $2 off with ID; coupons and discounts do not apply to special event trains. All sales are final, and refunds are given only if the railroad cancels a train. Gift certificates are sold online through ' + fhl(fh(GIFT), 'FareHarbor') + ' or by phone at (717) 944-4435, option 1, or toll free at 877-9TRAIN9, weekdays 10 am to 5 pm. ' + fhl(FH_ALL, 'Everything the railroad sells online') + '.</p>'
 '<p class="amx-note">Rides, dates and fares from the railroad&rsquo;s 2026 brochure, checked December 8, 2026. Rates and schedules can change.</p></section>')

SEASONS = [('christmas-2027', 'Santa&rsquo;s Surprise and Polar Bear Express 2027', True), ('regular-2027', 'M&amp;H Express, Dillinger and Station to Station', False),
           ('winter-2027', 'Cabin Fever winter rides', False), ('spring-2027', 'Easter Bunny Express and tea trains', False), ('fall-2027', 'Pumpkin Patch and Fall Foliage trains', False)]
NAMES = {'christmas-2027': 'Middletown Santa trains 2027', 'santa': 'Santa’s Surprise Train', 'polar': 'Polar Bear Express',
         'regular-2027': 'M&H regular rides 2027', 'winter-2027': 'M&H Cabin Fever 2027', 'spring-2027': 'M&H Easter and tea trains 2027', 'fall-2027': 'M&H pumpkin and foliage trains 2027'}
year = ('<section class="rtt-mp-sec amx amx-year" id="year" aria-labelledby="mhr-year-h"><h2 id="mhr-year-h">Cabin Fever to Polar Bear: the M&amp;H year</h2>'
 '<p>The 2027 brochure is not out yet. This is how the 2026 calendar ran, which is the best guide to when each train comes around.</p>'
 '<ul class="amx-cal" role="list"><li><b>January and February</b><span>Cabin Fever in a heated coach on the last Saturday of each month, and the first M&amp;H Express of the year.</span></li>'
 '<li><b>March and April</b><span>The Easter Bunny Express, a St. Patrick&rsquo;s murder mystery dinner, the Tea Party Train and the first Swatty Flyer and Station to Station runs.</span></li>'
 '<li><b>May to August</b><span>M&amp;H Express, Dillinger Express and Swatty Flyer dates most weekends, a Mother&rsquo;s Day dinner train, Ice Cream Sundae runs and Fourth of July trains.</span></li>'
 '<li><b>September to early November</b><span>High Tea, murder mystery dinners, the Pumpkin Patch Express and the Fall Foliage Train.</span></li>'
 '<li><b>Late November and December</b><span>Santa&rsquo;s Surprise Train at 1 pm and the Polar Bear Express after dark on weekends from Thanksgiving weekend to the Sunday before Christmas.</span></li></ul>'
 '<form class="amx-alert" id="ticket-alerts" novalidate aria-labelledby="mhr-alert-h"><h3 id="mhr-alert-h">Get a note when M&amp;H dates go on sale</h3><p>Tick the trains you want and we will send one short email when each opens. The Polar Bear Express is the one that fills first.</p>'
 '<fieldset><legend class="rtt-sr">Trains to hear about</legend>' + ''.join(f'<label><input type="checkbox" name="s" value="{k}"{" checked" if c else ""}><span>{l}</span></label>' for k, l, c in SEASONS) + '</fieldset>'
 '<div class="amx-alert__row"><label class="rtt-sr" for="amx-email">Your email</label><input id="amx-email" type="email" autocomplete="email" inputmode="email" placeholder="you@example.com" required><button type="submit" class="amx-btn amx-btn--go"><span>Watch these trains for me</span></button></div>'
 '<p class="amx-alert__err" role="alert"></p><p class="amx-alert__fine">This comes from Rally Takes the Train, not the railroad, and only about the trains you ticked. One click unsubscribes. <a href="/privacy">Privacy policy</a></p><p class="amx-alert__ok" role="status" hidden></p></form></section>')

# ---------------------------------------------------------------- 4. Kids, before, people, nearby, share
kids = ('<section class="rtt-mp-sec amx" id="kids" aria-labelledby="mhr-kids-h"><h2 id="mhr-kids-h">Matching the train to the child</h2>'
 '<ul class="amx-age" role="list"><li><b>Under 2</b><span>Lap riders on every train ($7 on the Santa trains, free on regular rides). A car seat needs its own paid seat on regular rides and is not allowed at all on the Santa trains.</span></li>'
 '<li><b>Ages 2 to 5</b><span>Santa&rsquo;s Surprise Train in daylight, the Easter Bunny Express and the 45-minute M&amp;H Express. Short, bright and back before nap time.</span></li>'
 '<li><b>Ages 5 to 11</b><span>The Polar Bear Express with its story and North Pole stop, the Pumpkin Patch Express in costume, and the Station to Station ride past the Amtrak line.</span></li>'
 '<li><b>Tweens, teens and grown-ups</b><span>The Dillinger Express, the Swatty Flyer for history buffs, and the dining and tea trains, which start at age 12 or 13.</span></li></ul>'
 '<ul class="amx-dos" role="list"><li><b>Give them a job.</b> Have them watch for the old canal bed beside the creek, and ask the narrator about Horse Thief Cave.</li>'
 '<li><b>Watch the freight.</b> The yard by the station often has freight cars and the yellow and black Western Maryland switcher parked, a reminder that this is a working railroad.</li>'
 '<li><b>Plan the bathroom stop.</b> The coach restrooms are emergency only, so everyone goes in the station first.</li></ul></section>')

panel = ORIG[ORIG.index('<div class="rtt-mp-panel">'):ORIG.index('<p class="rtt-mp-row">')]
assert panel.count('<div') == panel.count('</div>')
for a, b in [('<div class="rtt-mp-panel">', '<div class="rtt-mp-panel amx-glance">'),
             ('<dd>Train times are on the railroad&#x27;s 2026 schedule and brochure</dd>', '<dd>Trains on set dates only; Santa trains weekends to December 20, 2026 at 1 pm and 5 pm (6 pm Dec. 18). 2027 brochure not posted yet</dd>'),
             ('<dd>Fares are listed on the railroad&#x27;s schedule page; tickets online or by phone (Visa, MasterCard)</dd>', '<dd>Santa trains $25 ages 12+, $20 ages 2 to 11, $7 lap; regular rides from $13 to $30 in 2026. Reservations required, online or by phone (Visa, MasterCard)</dd>'),
             ('<dd>Milk &amp; Honey Express, an 11-mile narrated round trip of about 1 hour</dd>', '<dd>Narrated rides of 45 minutes to 1 hour 35 minutes along Swatara Creek; Santa trains 1&frac12; to 2 hours</dd>'),
             ('<dd>Pumpkin patch trains, Special event trains</dd>', '<dd>Santa&rsquo;s Surprise Train, Polar Bear Express, Easter Bunny, pumpkin, dinner and tea trains</dd>'),
             ('<dd>The station has modern ADA restrooms</dd>', '<dd>Station has modern ADA restrooms; the historic coaches are not ADA accessible. Manual wheelchairs up to 26 inches wide fit, motorized chairs do not</dd>'),
             ('Hours and prices as the museum posts them, checked October 19, 2026. Confirm before you go.', 'Times and fares from the railroad&rsquo;s 2026 brochure and FareHarbor listings, checked December 8, 2026. Confirm before you go.')]:
    panel = one(panel, a, b)
panel = one(panel, 'query=Middletown%20%26%20Hummelstown%20Railroad%2C%20Middletown%2C%20PA" target="_blank" rel="noopener">Middletown, Pennsylvania<span', 'query=136%20Brown%20Street%2C%20Middletown%2C%20PA%2017057" target="_blank" rel="noopener">136 Brown Street, Middletown, PA 17057<span')
MAP = 'https://www.google.com/maps/search/?api=1&amp;query=136%20Brown%20Street%2C%20Middletown%2C%20PA%2017057'
before = ('<section class="rtt-mp-sec amx" id="before" aria-labelledby="mhr-before-h"><h2 id="mhr-before-h">Race Street, the yard and the red brick station</h2>'
 '<div class="amx-depots"><div><h3>Middletown station</h3><p>136 Brown Street, Middletown, PA 17057, in Dauphin County. Every train boards here, and tickets are picked up at the window inside. GPS: 40.1935, &minus;76.7287.</p>'
 + ext(MAP, 'Directions') + '</div><div><h3>How far it is</h3><p>The railroad puts Middletown about 10 minutes from Harrisburg, 20 from Lancaster and 30 from York. From Hershey it is a short run west on U.S. 322 and Middletown Road, past the entrance to Indian Echo Caverns.</p></div></div>'
 '<ul class="amx-dos" role="list">'
 '<li><b>The last turn is the tricky one.</b> In Middletown, turn right from Vine Street onto Main Street, go one block only, and turn left onto Race Street. About eight blocks on, cross one railroad track and turn right at the M&amp;H sign between two tracks into the gravel lot, then drive through the yard to the station at the far end.</li>'
 '<li><b>Arrive 30 minutes early.</b> The railroad asks every rider to check in and be seated half an hour before departure, because the train leaves on time.</li>'
 '<li><b>Reservations for everything.</b> Every train now needs a reservation, regular rides included. Buy only through the railroad&rsquo;s own booking links or by phone; it warns that &ldquo;extra tickets&rdquo; offered by strangers on social media are a scam.</li>'
 '<li><b>Access.</b> The station has modern ADA restrooms and ADA parking, but the railroad says the 100-year-old coaches are not ADA accessible: manual wheelchairs no wider than 26 inches, bumpers included, can be accommodated, and motorized chairs will not fit through the doors. Talk to the reservations clerk before you book.</li>'
 '<li><b>House rules.</b> No pets, no smoking or vaping, and no alcohol on the train or the grounds. Trains run in all weather; the rare weather cancellation is decided with local authorities and the National Weather Service.</li>'
 '<li><b>Photos.</b> Buying a ticket lets the railroad use photos taken on board for its own promotion.</li></ul>'
 + panel + '</section>')
people = ('<section class="rtt-mp-sec amx" id="help" aria-labelledby="mhr-help-h"><h2 id="mhr-help-h">A short line that hires and takes volunteers</h2>'
 '<p>The M&amp;H is a private company, not a nonprofit museum, so there is no membership to buy. Riding, shopping the station gift shop and buying from the snack counter are what keep the coaches in service. The railroad also welcomes volunteers, with an application on its website, posts job openings, and shares news, photos and videos on its Facebook page. Freight shippers reach the freight agent at extension 102 or freight@mhrailroad.com.</p>'
 '<div class="amx-trip__act">' + ext(S + '/volunteering/', 'Volunteer application') + ext(S + '/employment/', 'Jobs at the railroad') + ext('https://www.facebook.com/pages/Middletown-PA/Middletown-Hummelstown-Railroad/89080039753', 'M&amp;H on Facebook') + '</div></section>')

near = re.search(r'<section class="rtt-mp-sec rtt-rv" aria-labelledby="nearby">[\s\S]*?</section>', ORIG).group(0)
EP = re.search(r'(historical-society-of-east-pennsboro-enola-pennsylvania"[\s\S]*?<span>)Pennsylvania, PA', near)
assert EP, 'east penn label'
near = near.replace(EP.group(0), EP.group(1) + 'Enola, PA', 1)
share_img = FS('KezH0at6RT0OoUDLoMc6', 1200)
share = (f'<aside class="amx amx-share" aria-labelledby="mhr-share-h" data-ke-skip><img src="{share_img}" alt="A red and white diesel locomotive and vintage coaches stopped on a snowy track under bare trees" width="1200" height="900" loading="lazy" decoding="async"><div><h2 id="mhr-share-h">Planning this with the grandparents?</h2><p>Send them the Santa train dates, the seats still open and the drive to Brown Street in one link.</p><div class="amx-share__b"><button type="button" class="amx-btn amx-btn--go" data-amx-share="native">Share</button><button type="button" class="amx-btn" data-amx-share="copy">Copy link</button>'
 + ''.join(f'<a class="amx-chip" data-amx-share="{k}" data-ke-skip data-no-rbo{"" if k in ("sms", "email") else " target=" + chr(34) + "_blank" + chr(34) + " rel=" + chr(34) + "noopener" + chr(34)} href="#">{l}</a>' for k, l in [("sms", "Text"), ("whatsapp", "WhatsApp"), ("facebook", "Facebook"), ("pinterest", "Pinterest"), ("email", "Email"), ("x", "X"), ("threads", "Threads"), ("bluesky", "Bluesky"), ("reddit", "Reddit")])
 + '</div></div></aside>')

more = re.search(r'<div class="rtt-route-more">[\s\S]*?</div>', ORIG).group(0)
claim = re.search(r'<div class="rtt-post__box rtt-post__box--sky rtt-mp-claim">[\s\S]*?</div>', ORIG).group(0)
x0 = ORIG.index('<!-- rtt-crosslinks -->'); x1 = ORIG.index('<!-- /rtt-crosslinks -->') + len('<!-- /rtt-crosslinks -->')
xl = ORIG[x0:x1]
src = re.search(r'<details class="rtt-post__box rtt-mu-src">[\s\S]*?</details>', ORIG).group(0)
src = src.replace('</ul>', ''.join(f'<li><a href="{u}" target="_blank" rel="noopener">{t}{SR}</a></li>' for u, t in [
    (WP + '2026/03/2026-MH-BROCHURE-Inside.png', 'M&amp;H Railroad: 2026 brochure (rides, dates, fares)'), (S + '/schedule/', 'M&amp;H Railroad: Milk &amp; Honey Express and weather policy'),
    (S + '/ride-guide-rules-info/', 'M&amp;H Railroad: Ride Guide, rules and accessibility'), (S + '/directions-2/', 'M&amp;H Railroad: Directions'),
    (S + '/about/', 'M&amp;H Railroad: About and roster'), (S + '/freight/', 'M&amp;H Railroad: Freight information'),
    (S + '/special-event-schedule/', 'M&amp;H Railroad: Special event schedule'), (S + '/volunteering/', 'M&amp;H Railroad: Volunteering'),
    ('https://en.wikipedia.org/wiki/Middletown_and_Hummelstown_Railroad', 'Wikipedia: Middletown and Hummelstown Railroad')]) + '</ul>', 1)
src = src.replace('</ul>', f'<li>{fhl(fh(SANTA, cal=True), "FareHarbor calendar: Santa&rsquo;s Surprise Train")}</li><li>{fhl(fh(POLAR, cal=True), "FareHarbor calendar: Polar Bear Express")}</li></ul>', 1)
OLD = 'Everything on this page comes from the museum&rsquo;s own website and social pages and, for history, Wikipedia, checked October 19, 2026.'
src = one(src, OLD, 'Rides, fares, rules, directions and the roster come from the railroad&rsquo;s own website and 2026 brochure, and Santa train dates and open departures from its FareHarbor booking pages, checked December 8, 2026. History from the railroad and Wikipedia; first written October 19, 2026. Photos are the railroad&rsquo;s own, from its website and FareHarbor listings.')

FAQ = [
 ('Is there a Santa train in Middletown, PA?', f'Yes, two. <a href="{RIDE}">Santa&rsquo;s Surprise Train</a> leaves the Middletown &amp; Hummelstown station at 1 pm, and the Polar Bear Express at 5 pm, on Saturdays and Sundays through December 20, 2026, with an extra 6 pm Polar Bear on Friday, December 18. Santa gives a gift to every child through age 11 on both.'),
 ('How much are Middletown &amp; Hummelstown Santa train tickets?', 'In 2026 both Christmas trains cost $25 for ages 12 and up, $20 for ages 2 to 11 and $7 for a child under 2 on a lap. Reservations are required and sales are final, with no refunds.'),
 ('What is the difference between Santa&rsquo;s Surprise Train and the Polar Bear Express?', 'The time of day and how Santa appears. Santa&rsquo;s Surprise Train is a daylight ride of about an hour and a half with Santa on board from the start. The Polar Bear Express runs after dark for about two hours: the conductor tells a Christmas story and Santa boards at the North Pole for the trip back.'),
 ('Is the Polar Bear Express the Polar Express?', 'No. The Polar Bear Express is the Middletown &amp; Hummelstown Railroad&rsquo;s own Christmas train, not the licensed Polar Express from the book and movie. For licensed Polar Express rides in the state, see our Pennsylvania Christmas train guide.'),
 ('Are the Middletown Santa trains sold out?', 'Not all of them on December 8, 2026. FareHarbor still listed Santa&rsquo;s Surprise Train on December 12, 13, 19 and 20, and the Polar Bear Express on December 13, 18, 19 and 20. The December 12 Polar Bear Express had dropped off the calendar, which usually means it is full.'),
 ('Where does the Middletown &amp; Hummelstown train leave from?', 'The 1891 station at 136 Brown Street, Middletown, PA 17057. From Main Street turn onto Race Street, go about eight blocks, cross one railroad track and turn right at the M&amp;H sign into the gravel lot, then drive through the yard to the station at the far end.'),
 ('How long is the Middletown &amp; Hummelstown train ride?', 'It depends on the train. The basic M&amp;H Express is listed at 45 minutes in the 2026 brochure, about an hour on the railroad&rsquo;s schedule page; the Swatty Flyer and Cabin Fever run 1 hour 10 minutes and the Dillinger Express 1 hour 35 minutes. Santa&rsquo;s Surprise Train takes about 1&frac12; hours and the Polar Bear Express about 2.'),
 ('What is the Middletown &amp; Hummelstown Railroad schedule?', 'Trains run on set dates rather than daily. In 2026 the brochure listed regular rides from late January to the end of August, Easter, tea, dinner and ice cream trains through the warm months, pumpkin and foliage trains in October, and Santa trains from Thanksgiving weekend to December 20. The 2027 brochure is not posted yet.'),
 ('How much does the M&amp;H train ride cost?', 'In 2026 the basic M&amp;H Express was $21 for ages 12 to 59, $17 for seniors 60 and up and $13 for ages 2 to 11, with lap children under 2 free. Other regular rides ran from $13 to $30, and dinner trains $95. Military, veterans, first responders and seniors get $2 off regular rides with ID.'),
 ('What happened to Middletown &amp; Hummelstown No. 91?', 'Canadian National No. 91 is a 2-6-0 Mogul built in 1910 by the Canadian Locomotive Company as CN 1013. The railroad lists it as out of service at this time, and Wikipedia describes it as undergoing its 1,472-day inspection and overhaul. Passenger trains run behind diesels, mainly No. 2, a 1955 GE.'),
 ('What locomotives does the M&amp;H Railroad have?', 'Its roster lists GE No. 1 (1941, ex U.S. Army), GE No. 2 (1955), GE steeplecab No. 66 (1948), steam No. 91 (1910), Alco S-6 No. 151 (1956, ex Western Maryland) and Alco T-6 No. 1016 (1969, ex Newburgh &amp; South Shore).'),
 ('Does the Middletown &amp; Hummelstown Railroad still have trolleys?', 'Its own roster still lists nine trolleys, including cars from Brooklyn, Philadelphia, Dallas, York and Rio de Janeiro. Wikipedia reports that most have been sold or donated: York Railways 162 went to the Rockhill Trolley Museum in January 2025 and a Rio tram to the Fox River Trolley Museum in March 2025. They do not carry passengers.'),
 ('Does the Middletown &amp; Hummelstown Railroad still haul freight?', 'Yes. Freight has run without a break since the independent company took over in 1976 with one locomotive and two employees. It connects with Norfolk Southern at Middletown via Amtrak&rsquo;s Keystone Line and at Hummelstown via the former Reading Lebanon Valley Branch, with crews on call around the clock.'),
 ('When was the Middletown &amp; Hummelstown Railroad built?', 'Local businessmen formed the company in 1888 and finished the line in 1890. It was part of the Philadelphia &amp; Reading, later the Reading Company, until 1976, and tourist trains began in 1986.'),
 ('Is the Middletown &amp; Hummelstown train wheelchair accessible?', 'Partly. The station has ADA parking and modern ADA restrooms, but the railroad says its historic coaches are not ADA accessible. Manual wheelchairs up to 26 inches wide, including bumpers, can ride; motorized wheelchairs do not fit through the coach doors. The caboose on ice cream trains is not accessible. Call (717) 944-4435 before booking.'),
 ('Can I bring a car seat or stroller on the M&amp;H train?', 'Car seats and baby carriers are not allowed on the Santa trains. On other rides a car seat needs its own purchased seat. Children under 2 ride on a lap.'),
 ('Are there restrooms on the Middletown &amp; Hummelstown train?', 'Each historic coach has a single old restroom meant for emergencies only. Use the modern restrooms in the station before and after the ride; at busy times, including the Santa trains, the railroad adds portable toilets.'),
 ('Does the Middletown &amp; Hummelstown Railroad run in bad weather?', 'Yes. Trains run in all kinds of weather, and the rare cancellation is decided with local authorities and the National Weather Service. Refunds are issued only when the railroad cancels a train.'),
 ('Is there a train ride near Hershey, PA?', 'The Middletown &amp; Hummelstown Railroad is the closest, a short drive west of Hershey by U.S. 322 and Middletown Road, past Indian Echo Caverns. Its line runs between Middletown and Hummelstown along Swatara Creek.'),
 ('What train attractions are near the Middletown &amp; Hummelstown Railroad?', 'The Williams Grove Railroad near Mechanicsburg is about 15 miles away. The Ma &amp; Pa Railroad Heritage Village, the Stewartstown Railroad and the Northern Central Railway of York are about 30 miles south, and Strasburg, about 33 miles east, has the Choo Choo Barn, the Strasburg Rail Road and the Railroad Museum of Pennsylvania.'),
]
strip_t = lambda s: re.sub(r'\s+', ' ', H.unescape(re.sub(r'<[^>]+>', '', s))).strip()
faq = f'<h2 id="faq">Before you ride the M&amp;H: <em>{len(FAQ)} answers</em></h2><div class="rtt-post__faq">' + ''.join(f'<details id="faq-{i+1}"><summary>{q}</summary><p>{a}</p></details>' for i, (q, a) in enumerate(FAQ)) + '</div>'
toc = '<nav class="rtt-post__toc" aria-label="On this page"><p>On this page</p><ol>' + ''.join(f'<li><a href="#{a}">{b}</a></li>' for a, b in [
    ('christmas', 'Santa trains'), ('story', 'Freight since 1976'), ('ride', 'The ride and the roster'), ('rides', 'Rides and fares'),
    ('year', 'The year and alerts'), ('kids', 'By age'), ('before', 'Getting there'), ('nearby', 'Nearby'), ('faq', 'Questions')]) + '</ol></nav>'

# ---------------------------------------------------------------- JSON-LD
ld = json.loads(re.search(r'<script type="application/ld\+json">([\s\S]*?)</script>', ORIG).group(1))
LEDE = strip_t(LEDE_HTML)
DESC = 'Middletown & Hummelstown Railroad, Middletown PA: Santa’s Surprise Train and the Polar Bear Express, narrated rides along Swatara Creek, 2026 fares, the roster and how to get there.'
ADDR = {"@type": "PostalAddress", "streetAddress": "136 Brown Street", "addressLocality": "Middletown", "addressRegion": "PA", "postalCode": "17057", "addressCountry": "US"}
PL = {"@type": "TrainStation", "name": "Middletown & Hummelstown Railroad station, Middletown", "address": ADDR}
FHU = lambda pk: f'https://fareharbor.com/embeds/book/mhrailroad/items/{pk}/calendar/2026/12/?full-items=yes&flow=no&asn=fhdn&asn-ref=rallytakesthetrain-usd&ref=rallytakesthetrain-usd'
def trip(key, name, desc, offers, dur, url):
    return {"@type": "TouristTrip", "@id": f"{U}#trip-{key}", "name": name, "description": desc, "touristType": "Families", "itinerary": PL, "url": url, "duration": dur,
            "offers": [{"@type": "Offer", "name": n, "price": p, "priceCurrency": "USD", "url": url, "availability": "https://schema.org/" + av} for n, p, av in offers]}
XO = [('Ages 12 and up', 25, 'InStock'), ('Ages 2 to 11', 20, 'InStock'), ('Under 2, on a lap', 7, 'InStock')]
TT = [trip('santas-surprise', 'Santa’s Surprise Train, Middletown PA', 'Daylight Christmas ride in 1920s Lackawanna coaches along Swatara Creek; Santa visits each child on board with a gift for ages 0 to 11. Weekends November 28 to December 20, 2026 at 1 pm.', XO, 'PT1H30M', FHU(SANTA)),
      trip('polar-bear', 'Polar Bear Express, Middletown PA', 'After-dark Christmas ride; the conductor tells a Christmas story and Santa boards at the North Pole with a gift for every child through age 11. Weekends at 5 pm through December 20, 2026, plus Friday December 18 at 6 pm.', XO, 'PT2H', FHU(POLAR)),
      trip('mh-express', 'M&H Express, Middletown & Hummelstown Railroad', 'Narrated ride along Swatara Creek and the 1827 Union Canal towpath in 1920s Delaware, Lackawanna & Western coaches. 2026 dates February to August; 2027 dates not yet posted.',
           [('Ages 12 to 59', 21, 'OutOfStock'), ('Seniors 60 and up', 17, 'OutOfStock'), ('Ages 2 to 11', 13, 'OutOfStock')], 'PT45M', S + '/schedule/')]
museum_id = None
for n in ld['@graph']:
    t = n.get('@type'); ts = t if isinstance(t, list) else [t]
    if 'WebPage' in ts:
        n['dateModified'] = '2026-12-08'; n['lastReviewed'] = '2026-12-08'; n['description'] = DESC
    if 'BlogPosting' in ts:
        n['dateModified'] = '2026-12-08T17:00:00-05:00'; n['description'] = DESC
    if 'Book' in ts:
        n['sameAs'] = [x for x in n.get('sameAs', []) if 'amazon' not in x and 'barnesandnoble' not in x]
        n.pop('workExample', None)
    if n.get('@id', '').endswith('#museum'):
        museum_id = n['@id']
        n['description'] = LEDE; n['priceRange'] = '$13 to $95'; n['telephone'] = '+1-717-944-4435'; n['address'] = ADDR
        n['geo'] = {"@type": "GeoCoordinates", "latitude": 40.1935, "longitude": -76.728679}
        n['openingHoursSpecification'] = [{"@type": "OpeningHoursSpecification", "description": "Trains on scheduled dates only; reservations required. Santa trains Saturdays and Sundays 1 pm and 5 pm, Friday December 18 6 pm", "validFrom": "2026-11-28", "validThrough": "2026-12-20", "dayOfWeek": ["https://schema.org/Saturday", "https://schema.org/Sunday"], "opens": "12:30", "closes": "19:00"}]
        n['isAccessibleForFree'] = False
        n['amenityFeature'] = [{"@type": "LocationFeatureSpecification", "name": "Train rides", "value": True},
                               {"@type": "LocationFeatureSpecification", "name": "Accessibility information", "value": "Station has ADA parking and modern ADA restrooms; historic coaches are not ADA accessible; manual wheelchairs up to 26 inches wide can be accommodated"}]
        n['additionalProperty'] = [p for p in n.get('additionalProperty', []) if p.get('name') not in ('Admission', 'Train fares')] + [
            {"@type": "PropertyValue", "name": "Santa train fares 2026", "value": "$25 ages 12+, $20 ages 2 to 11, $7 lap under 2"},
            {"@type": "PropertyValue", "name": "M&H Express fare 2026", "value": "$21 ages 12 to 59, $17 seniors 60+, $13 ages 2 to 11, lap under 2 free"},
            {"@type": "PropertyValue", "name": "Dillinger Express fare 2026", "value": "$30 ages 12 to 59, $22 seniors 60+, $19 ages 2 to 11"},
            {"@type": "PropertyValue", "name": "Line", "value": "7 miles, Middletown to Hummelstown; freight service since 1976, passenger trains since 1986"}]
        so = n.get('subjectOf'); so = so if isinstance(so, list) else ([so] if so else [])
        n['subjectOf'] = so + [{"@id": x['@id']} for x in TT]
    if 'FAQPage' in ts:
        n['mainEntity'] = [{"@type": "Question", "@id": f"{U}#faq-{i+1}", "url": f"{U}#faq-{i+1}", "name": strip_t(q), "answerCount": 1, "acceptedAnswer": {"@type": "Answer", "url": f"{U}#faq-{i+1}", "text": strip_t(a)}} for i, (q, a) in enumerate(FAQ)]
assert museum_id
ld['@graph'] = [n for n in ld['@graph'] if not (isinstance(n.get('@id'), str) and n['@id'].endswith('#edition-paperback-amazon'))]
for t in TT: t['provider'] = {"@id": museum_id}
ld['@graph'] += TT
assert not [x for x in ld['@graph'] if x.get('@type') == 'Event']
LD = '<script type="application/ld+json">' + json.dumps(ld, ensure_ascii=False).replace('</', '<\\/') + '</script>'
assert 'amazon' not in LD.lower(), 'amazon in ld'

# ---------------------------------------------------------------- CSS / JS
CSS = R('amsrc/amx.css'); FONT = R('amsrc/font.html')
RCSS = R('amsrc/repair.css').replace('rtt-mp-arkansas-and-missouri-railroad-springdale', 'rtt-mp-' + SLUG).replace('amx-repair-css', 'amx-repair-css-mhr')
RCSS = re.sub(r'[^{}]*(?:rtt-mp-rally|rtt-s1|rtt-look-inside|rtt-free|rtt-book)[^{}]*\{[^{}]*\}', '', RCSS)
P = '.rtt-post.rtt-post.amx-page '
EXTRA = ('<style id="amx-mhr-css">' + P + 'figure.amx-ph{margin:22px 0!important;padding:0!important}'
 + P + 'figure.amx-ph img{display:block;width:100%!important;height:auto!important;max-height:460px;object-fit:cover;border-radius:0!important;margin:0!important}'
 + P + 'figure.amx-ph figcaption{margin:6px 0 0!important;font-size:13px!important;color:#6b5f55!important}'
 + P + 'figure.amx-ph figcaption span{display:block;font-size:12px}'
 + P + '.amx-share img{object-fit:cover}' + P + 'button.amx-link{border:0!important;background:none!important;padding:0!important;cursor:pointer}'
 + P + '.mhr-chips{display:flex;flex-wrap:wrap;gap:8px;margin:0!important}'
 + P + '.mhr-board dd{margin:0!important}' + P + '.mhr-board dt b{white-space:nowrap}'
 + P + '.amx-chip.mhr-open{background:#1f3326!important;color:#f8f4ee!important;border-color:#1f3326!important}'
 + P + '.amx-chip.mhr-gone{text-decoration:line-through;opacity:.7;cursor:default}'
 + P + '.mhr-era dt b,' + P + '.mhr-eng dt b{white-space:nowrap}'
 + P + '.mhr-line svg{max-width:560px;display:block;margin:0 auto}'
 + P + '#christmas .amx-trip__n span,' + P + '#rides .amx-trip__n span{font-size:12px;max-width:110px;line-height:1.2}'
 + P + '.amx-trip__act a+a,' + P + '.amx-trip__act a+button{margin-left:12px}'
 + P + '#help .amx-trip__act{display:flex;flex-wrap:wrap;gap:10px 14px;margin-top:12px}' + P + '#help .amx-trip__act a+a{margin-left:0}'
 + P + '.amx-tbl table{table-layout:fixed;width:100%;min-width:0}' + P + '.amx-tbl th,' + P + '.amx-tbl td{overflow-wrap:anywhere}'
 + P + '.amx-tbl td:nth-child(5){font:600 14px/1.35 "Nunito",sans-serif!important;font-stretch:100%!important;white-space:normal!important;color:#231c19!important}'
 + P + '.amx-tbl thead th:first-child{width:30%}'
 + '@media (max-width:600px){' + P + '.amx-tbl th,' + P + '.amx-tbl td{padding:8px 4px!important;font-size:13px!important}' + P + '.amx-tbl td{font-size:17px!important}}</style>')
JS = R('amsrc/amx.js')
JS = re.sub(r'NAMES=\{[^}]*\}', 'NAMES=' + json.dumps(NAMES, ensure_ascii=False), JS, count=1)
for a, b in [('https://www.rallytakesthetrain.com/museums/arkansas-and-missouri-railroad-springdale', U),
             ('Arkansas & Missouri Railroad: train rides from Springdale and Van Buren, cars and fares', 'Middletown & Hummelstown Railroad: Santa trains, rides and fares'),
             ('"arkansas-missouri"', '"middletown-hummelstown"'), ('"amx-1"', '"amx-mhr-1"'), ('"ar-springdale"', '"pa-middletown"'),
             ('"Arkansas & Missouri Railroad"', '"Middletown & Hummelstown Railroad"'), ('"Springdale"', '"Middletown"'), ('"Arkansas"', '"Pennsylvania"')]:
    assert a in JS, a
    JS = JS.replace(a, b)
assert 'rkansas' not in JS and 'Springdale' not in JS

MAIN = '<div class="rtt-post rtt-mu-page rtt-mp amx-page">'
NEW = (head + MAIN + toc + xmas + story + ride + trips + year + kids + before + people + near + share + more + claim + src + faq
       + '<nav class="rtt-route-crumb" aria-label="Back"><a href="/museums/train-museums-pennsylvania"><span aria-hidden="true">&larr;</span> All train museums in Pennsylvania</a></nav>' + LD + '</div>\n' + xl + '\n' + FONT + CSS + RCSS + EXTRA + JS)
open(os.path.join(D, 'body.html'), 'w').write(NEW)
vis = re.sub(r'<(script|style)\b[\s\S]*?</\1>', ' ', NEW)
txt = H.unescape(re.sub(r'<[^>]+>', ' ', re.sub(r'<svg\b[\s\S]*?</svg>', ' ', vis)))
print('words', len(txt.split()), 'bytes', len(NEW), 'faq', len(FAQ))
print('bad', [w for w in ['—', '–', '!', 'magical', 'Magical', ' - ', 'amazon', 'Amazon', 'Barnes', 'coloring page'] if w in txt], [w for w in ['rtt-s1', 'look-inside', 'rtt-mp-rally', 'rtt-free', 'barnesandnoble', 'amazon.com', '/coloring-pages'] if w in NEW])
fhs = re.findall(r'href="(https://fareharbor[^"]+)"', NEW)
print('fh links', len(fhs), 'untagged', [u for u in fhs if 'asn=fhdn' not in u])
print('fh anchors w/o sponsored', len(re.findall(r'<a [^>]*href="https://fareharbor(?![^>]*noopener sponsored)[^>]*>', NEW)))
