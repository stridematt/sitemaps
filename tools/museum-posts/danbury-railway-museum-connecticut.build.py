# Danbury Railway Museum (Danbury CT): Dec 8 2026 upgrade into the A&M (amx) design under RULE ZERO and RULE ONE.
# Not Museum Verified, no kids mode, no custom coloring book: flip book, Bring Rally along, Amazon card and the generic
# coloring box are dropped. Kept: crumb, meta, badges, highlights, glance, contact, socials, actions, passport row,
# don't miss, only here, nearby, more for train families, claim box, sources, cross-links, every history fact.
import json, re, html as H

SLUG = 'danbury-railway-museum-connecticut'
U = 'https://www.rallytakesthetrain.com/museums/' + SLUG
W = '/home/claude/museum-work/' + SLUG + '/'
O = open(W + 'orig.html').read()
AM = open('/tmp/am_repair.html').read()

def between(s, a, b, start=0):
    i = s.index(a, start); j = s.index(b, i) + len(b); return s[i:j]
def one(s, old, new):
    assert s.count(old) == 1, (s.count(old), old[:80]); return s.replace(old, new)

NT = '<span class="rtt-sr"> (opens in a new tab)</span>'
ext = lambda href, label, cls='amx-link': f'<a class="{cls}" href="{href}" target="_blank" rel="noopener">{label}{NT}</a>'
TAG = '?asn=fhdn&amp;asn-ref=rallytakesthetrain-usd&amp;ref=rallytakesthetrain-usd&amp;full-items=yes&amp;flow=no'
FHB = 'https://fareharbor.com/embeds/book/danburyrail/items/'
def fh(path, label, cls='amx-btn', key=''):
    return (f'<a class="{cls}" href="{FHB}{path}{TAG}" target="_blank" rel="noopener sponsored" data-ke-skip data-no-rbo'
            + (f' data-amx-book="{key}"' if key else '') + f'>{label}{NT}</a>')
SITE = 'https://www.danburyrail.org/'
CR = 'Danbury Railway Museum'
SQ = 'https://images.squarespace-cdn.com/content/v1/5c6ae28990f904697b81cb83/'
def sq(path, w, h, to=1200):
    s = min(1.0, to / w); return f'{SQ}{path}?format={to if w > to else w}w', round(w * s), round(h * s)
def photo(src, alt, cap, credit=CR):
    u, w, h = src
    return (f'<figure class="amx-ph"><img src="{u}" width="{w}" height="{h}" alt="{alt}" loading="lazy" decoding="async">'
            f'<figcaption>{cap} <span>Photo: {credit}</span></figcaption></figure>')
P = {
 'night': sq('1790815244769-M9SMSPUBXVYK0TXUQFY9/IMG_8206_sm.jpg', 3000, 2000),
 'lobby': sq('054fdd55-f535-4e3a-b152-4fd430047e82/IMG_4166.jpg', 6000, 4000),
 'window': sq('1f22e948-c9cb-4ba7-93fc-63e4e8654162/IMG_4036.jpg', 5688, 3592),
 'tt': sq('1587062672756-0ECJRN3901090LUGQVDD/47.jpg', 2500, 1667),
 'yard': sq('1580335884505-IK8CQ7MY6QHI4GTQP5H0/Rail+Yard+Philip+Beard+12-2015+-+crop.jpg', 2500, 1464),
 'pump': sq('1586794496541-PXP7MGKUXN7VCIRDR6CB/12-2015+Philip+Beard+2.jpg', 2500, 1667),
 'station': sq('1584291991089-Q262XU0OHCWJ2475TW1Z/31958978_1657567337659966_5832801175514120192_o.jpg', 1904, 1265),
 'rs1': sq('1580335452216-ALHZ5QG0KALN16ASKGEA/IMG_0910.jpg', 2500, 1667),
 'steam': sq('1580484633738-7O3NJW74JS9NNGI2CW1L/IMG_1075.jpg', 2500, 1667),
 'mn': sq('1589468714492-YJEPLRFFVDNEK4ADEZ0Q/IMG_0918.jpg', 2500, 1667),
}
RIDE_PAGE = '/christmas-train-rides/connecticut/santa-trains-danbury'
IT = 664694

# ---------- pieces kept from the original ----------
badges = between(O, '<p class="rtt-mu-badges">', '</p>')
hl = between(O, '<ul class="rtt-mp-hl"', '</ul>')
glance = between(O, '<div class="rtt-route-facts rtt-mp-glance">', '</dl>')
contact = between(O, '<div class="rtt-mp-contact" id="contact">', '</div></div></div>')[:-len('</div></div>')]
prow = between(O, '<p class="rtt-mp-row">', '</span></span></p>')
dm = between(O, '<div class="rtt-mp-dm">', '</ol></div>')
only = between(O, '<aside class="rtt-mp-unique rtt-rv"', '</aside>')
more = between(O, '<div class="rtt-route-more">', '</ul></div>')
claim = between(O, '<div class="rtt-post__box rtt-post__box--sky rtt-mp-claim">', '</p></div>')
near = between(O, '<section class="rtt-mp-sec rtt-rv" aria-labelledby="nearby">', '</section>')
XL = O[O.index('<!-- rtt-crosslinks -->'):]
assert 'rtt-s1' not in XL and '<script' not in XL and 'amazon' not in XL.lower()

badges = one(badges, 'Open year-round on weekends; train rides early spring to October and in December',
             'First Gift Express Santa trains through December 21, 2026; weekend museum hours resume after Christmas')
dm = one(dm, 'Built around 1914 for a roundhouse that later burned, it is',
         'Built in 1917 by George P. Nichols &amp; Bro. for the New Haven&rsquo;s engine house, whose back shops later burned; it is')
only = one(only, "The Danbury yard's turntable, built around 1914, is", "The Danbury yard's 95-foot turntable, put in for the New Haven&rsquo;s 1917 repair shop, is")
glance = re.sub(r'(<dt>Hours</dt><dd>)[^<]*(</dd>)', r'\1Saturdays and Sundays, 10 am to 4 pm, year-round; from Thanksgiving weekend through December 25 only First Gift Express ticket holders are let in (1:30 to 9 pm on train days). Closed most major holidays\2', glance)
glance = re.sub(r'(<dt>Admission</dt><dd>)[^<]*(</dd>)', r'\1$10 ages 3 and up since May 2, 2026; members and under 3 free. First Gift Express: $31.80 a seat for ages 2 and up with fees, under 2 free, admission included\2', glance)
glance = re.sub(r'(<dt>Parking</dt><dd>)[^<]*(</dd>)', r'\1Museum lot on White Street (fills during events); Patriot Garage on Patriot Drive, $3 a day, $1 off with weekend validation; free on Sundays at the Metro-North station\2', glance)
glance = re.sub(r'(<dt>Seasonal events</dt><dd>)[^<]*(</dd>)', r'\1The First Gift Express in December, Pumpkin Patch Trains in October, Storytime Express, Steel &amp; Wheels Car Show, Owney RPO Day, the Short Lines &amp; Short Stories Lecture Series and Your Hand on the Throttle\2', glance)
assert '1914' not in dm + only

# nearby: keep the original list and distances, fresh heading and intro
near = near.replace('class="rtt-mp-sec rtt-rv" aria-labelledby="nearby"', 'class="rtt-mp-sec amx" id="nearby-sec" aria-labelledby="nearby"', 1)
near = one(near, '<h2 id="nearby">Other rail stops from Danbury</h2>', '<h2 id="nearby">Next stops within an hour of White Street</h2>')
intro_old = near[near.index('<p>'):near.index('</p>') + 4]
near = one(near, intro_old, '<p>Straight-line miles from Union Station. South Norwalk&rsquo;s <a href="/museums/sono-switch-tower-museum-south-norwalk-connecticut">SoNo Switch Tower Museum</a>, about 21 miles down the old Danbury branch, keeps the interlocking tower that guarded the junction. Thomaston, about 27 miles northeast, is where the <a href="/museums/railroad-museum-of-new-england-thomaston-connecticut">Railroad Museum of New England</a> settled after its 1994 talks with Danbury fell through; today the two museums share member benefits. East Haven&rsquo;s trolleys and two New York stops round out the list, and <a href="/museums/train-museums-connecticut">every Connecticut train museum</a> sits on one map.</p>')

# ---------- top ----------
pre = O[:O.index('<p class="rtt-mu-badges">')]
pre = re.sub(r'Updated October 19, 2026 &middot; \d+ min read', 'Updated December 8, 2026 &middot; 14 min read', pre)
assert 'December 8, 2026' in pre
lede = ('<p class="rtt-post__lede">The Danbury Railway Museum lives in the 1903 Union Station on White Street, the depot Hitchcock borrowed for Strangers on a Train, with a 10-acre yard and Connecticut&rsquo;s only intact turntable behind it. '
        'In December the whole place turns into the First Gift Express, a short Rail Diesel Car ride that ends with Santa handing your child a present; on December 8, 2026 the last open seats were on Monday, December 21.</p>')
top = pre + badges + lede + prow + '</div>\n'

# ---------- 1. Christmas ----------
CAL = json.load(open(W + f'cal_{IT}_12.json'))['calendar']
HR = lambda t: (lambda h, m: f"{h % 12 or 12}{':' + m if m != '00' else ''} {'am' if h < 12 else 'pm'}")(int(t[:2]), t[3:])
DAY = {'2026-12-12': 'Sat, Dec 12', '2026-12-13': 'Sun, Dec 13', '2026-12-19': 'Sat, Dec 19', '2026-12-20': 'Sun, Dec 20', '2026-12-21': 'Mon, Dec 21'}
def board():
    rows = {}
    for w in CAL['weeks']:
        for d in w['days']:
            for a in d['availabilities']:
                rows.setdefault(a['start_at'][:10], []).append((a['start_at'][11:16], a['pk'], a.get('is_sold_out')))
    out = []; n_open = 0
    for d in sorted(rows):
        chips = []
        for t, pk, so in rows[d]:
            if so:
                chips.append(f'<span class="amx-chip dry-gone" aria-label="{HR(t)} sold out"><s>{HR(t)}</s></span>')
            else:
                n_open += 1
                chips.append(fh(f'{IT}/availability/{pk}/book/', HR(t) + ' open', 'amx-chip dry-open', f'gift-{d[8:]}-{t[:2]}{t[3:]}'))
        out.append(f'<li><b>{DAY[d]}</b><span>{"".join(chips)}</span></li>')
    return '<ul class="amx-cal dry-board" role="list">' + ''.join(out) + '</ul>', n_open
BOARD, NOPEN = board()
assert NOPEN == 2, NOPEN

xmas = f'''<section class="rtt-mp-sec amx amx-trips" id="christmas" aria-labelledby="dry-xmas-h"><h2 id="dry-xmas-h">The First Gift Express: Santa hands out the first present</h2>
<p>Danbury does not run a long scenic Santa ride. Its Christmas fundraiser is built around one moment: Santa and Mrs. Claus giving each child the first gift of the season, a present you either bring already wrapped or pick from the museum&rsquo;s online gift menu when you book. The museum calls the train The Snow Clipper, and the event has sold out in each of the past three years.</p>
<ol class="amx-steps" role="list"><li><b>Check in at Union Station.</b> Your ticket covers the museum and yard. Inside the 1903 depot there are running model railroads, the exhibits and a Letters to Santa coloring table; write your mailing address on the letter, because Santa answers.</li>
<li><b>A very short ride.</b> Everyone boards a restored 1950s Rail Diesel Car for a loop through the historic Danbury yard. Treat it as a few minutes of train, not an excursion.</li>
<li><b>Santa, unhurried.</b> Elves walk you back to the station for a meet and greet with Santa and Mrs. Claus, and your child receives the gift you arranged.</li>
<li><b>Cocoa in the yard.</b> Afterward you can wander the railyard with hot chocolate, marshmallows and a fresh baked cookie.</li></ol>
<h3 class="amx-h3">Departures left this season</h3>
{BOARD}
<p class="amx-note">Struck times were sold out on the museum&rsquo;s FareHarbor calendar when we checked on December 8, 2026; the two open Monday times link straight to booking. December 21 seats were held back and released later in the season, so look again even if a time shows full. Online reservations close 10 hours before each departure and there are no walk-in sales.</p>
{photo(P['night'], 'A dark passenger car with lit windows parked beside a steam locomotive number 1455 wrapped in Christmas lights and a wreath at night', 'The lighted yard on a Santa Train evening. The 5, 6:30 and 8 pm trains leave after dark.')}
<div class="amx-tbl"><table><caption class="rtt-sr">First Gift Express ticket types, December 2026</caption><thead><tr><th scope="col">Ticket</th><th scope="col">Base</th><th scope="col">With fees</th><th scope="col">Ages</th><th scope="col">Good to know</th></tr></thead><tbody>
<tr><th scope="row">Adult</th><td>$30</td><td>$31.80</td><td>18+</td><td>Grown-ups pay the same as kids; museum admission is included</td></tr>
<tr><th scope="row">Child</th><td>$30</td><td>$31.80</td><td>2 to 17</td><td>Each child ticket needs a gift: your own wrapped present or one from the menu</td></tr>
<tr><th scope="row">Toddler</th><td>$0</td><td>$0</td><td>Under 2</td><td>Still book a toddler seat so the elves know who is coming</td></tr>
</tbody></table></div>
<p>The gift menu on the booking page runs from Melissa &amp; Doug sticker pads at $8.99 and wooden train cars at $26.99 to wooden Amtrak and subway sets near $40, plush New Haven, New York Central and Conrail engines at $30, an FL-9 plush at $35, battery Lionel sets and a Lionel Polar Express O-gauge set at $479.99; the museum says menu gifts come wrapped, with batteries. Pick &ldquo;BYOP&rdquo; to bring your own present instead. Members get a discount on most special events.</p>
<div class="amx-trip__act">{fh(f"{IT}/calendar/2026/12/", 'First Gift Express calendar', 'amx-btn amx-btn--go', 'gift-cal')}<a class="amx-btn" href="{RIDE_PAGE}">Our Danbury Santa train guide</a>{ext(SITE + 'santa', 'The museum&rsquo;s Santa page', 'amx-btn')}</div>
<p class="amx-note">Schedule, fares and gift prices from the museum&rsquo;s Santa page and its FareHarbor booking page, read December 8, 2026. For a longer holiday ride, our <a href="/christmas-train-rides/connecticut">Connecticut Christmas train guide</a> compares every option in the state.</p>
</section>
'''

# ---------- 2. History ----------
story = f'''<section class="rtt-mp-sec amx" id="story" aria-labelledby="dry-story-h"><h2 id="dry-story-h">A depot built because three railroads became one</h2>
<p>Danbury got its railroad charter in May 1850, for the Danbury &amp; Norwalk, and regular trains started in March 1852. By the 1880s the hat city had three railroads and three separate little stations: the Danbury &amp; Norwalk on Main Street where the post office stands now, the New York &amp; New England (its old offices survive inside the Leahy Fuel buildings) and the Housatonic on the Maybrook freight line. All three ended up in the New York, New Haven &amp; Hartford in 1892, a loop track tied the lines together in 1896, and the city pushed for one proper depot.</p>
<p>Union Station opened on July 13, 1903. A. Malkin designed it in buff and brown brick, Richardsonian Romanesque in its bones with Colonial Revival windows, in an L shape said to be the largest station on the New Haven&rsquo;s New York Division. You still walk in under a 12-foot brick arch; the long benches are original, the fireplace has its patterned brick, and a lunch counter once filled one corner. Timetables of the early 1900s show about 125 trains a day: hatters and hat buyers, commuters for Bridgeport and New York, and every October the crowds for the Danbury Fair. The Norwalk line was electrified in 1925 for straight runs to Grand Central. In 1951 Alfred Hitchcock cast the building as &ldquo;Metcalf Station&rdquo; in Strangers on a Train because of its curved platform.</p>
{photo(P['station'], 'A long low brick depot with a dark hipped roof behind a curving drive, with a flowering cherry tree in the foreground', 'Union Station from White Street. It has been on the National Register since 1986.')}
<p>The slide came after World War II, as highways took the freight and cars, planes and hatless heads took the riders. The 1955 flood left a high water mark 4 feet above the waiting room floor, the sagging platform canopy was gone by the end of that decade, the New Haven became Penn Central on January 1, 1969, and in the 1970s the station was marked for demolition until federal money for the redevelopment plan was withdrawn. The last intercity train left for Pittsfield in 1972, and Metro-North closed the building in 1993.</p>
</section>
<section class="rtt-mp-sec amx" id="museum" aria-labelledby="dry-ives-h"><h2 id="dry-ives-h">The storefront years on Ives Street</h2>
<p>The museum almost belonged to someone else. In 1991 the city swapped land near the &ldquo;gas ball&rdquo; with the state for the crumbling station, and talks began with the Railroad Museum of New England, which had outgrown Essex; a city ISTEA grant of $1.5 million for the restoration followed in the summer of 1992. Those talks collapsed in early February 1994 and the RMNE went to Thomaston. Mayor Gene Eriquez, not willing to lose a downtown landmark, asked the Western Connecticut chapter of the National Railway Historical Society for a plan. Within days the late Peter Cornwall and the late John Flower brought him one, and the Danbury Railway Museum was incorporated as a nonprofit in March 1994.</p>
<p>For its first year it was a storefront at 16 Ives Street. A lease made it sole tenant of the yard in 1995, and on a snowy April 8 the Housatonic Railroad delivered five state-owned coaches, with a surprise ex-New Haven gondola. Metro-North gave two Budd Rail Diesel Cars and two Burro cranes. About a thousand people came to the station&rsquo;s rededication in late 1995. In January 1996 the museum bought its first locomotive, an ALCO RS-1 from Vermont&rsquo;s Green Mountain Railroad; an ex-New Haven NE-5 caboose that had worked the Danbury area came in February; and in April 1996 the volunteers moved into the restored station at 120 White Street.</p>
<ul class="amx-cal" role="list">
<li><b>1852</b><span>March: the first regular Danbury &amp; Norwalk trains.</span></li>
<li><b>1903</b><span>July 13: Union Station opens.</span></li>
<li><b>1917</b><span>The New Haven starts its Danbury engine house and 95-foot turntable.</span></li>
<li><b>1951</b><span>Strangers on a Train is filmed on the curved platform.</span></li>
<li><b>1993</b><span>Metro-North closes the station.</span></li>
<li><b>1994</b><span>March: the museum is incorporated and opens on Ives Street.</span></li>
<li><b>1996</b><span>First locomotive and caboose; April move into Union Station.</span></li>
<li><b>2005</b><span>The turntable joins the National Register.</span></li>
<li><b>2008</b><span>October: the fairgrounds pumphouse is moved into the yard.</span></li>
<li><b>2024</b><span>January: two New York Central electrics reach Danbury rails.</span></li></ul>
<p>Inside the station today are lanterns, dining car china and silverware, timetables, tools, uniforms, telegrams and old photographs, the original ticket window, running model railroads and a play area for small visitors. The old baggage room is the gift shop and the Adams Express room holds the research library and archives.</p>
{photo(P['lobby'], 'Families in winter coats inside a wood trimmed station waiting room decorated with a Christmas tree, poinsettias and framed railroad photos', 'The Union Station waiting room dressed for December.')}
</section>
<section class="rtt-mp-sec amx" id="yard" aria-labelledby="dry-tt-h"><h2 id="dry-tt-h">A pit full of fire debris that spins again</h2>
<p>Out back is a 15-track, 10-acre yard with more than 70 pieces of rolling stock and locomotives, a few rotated out for visitors to walk through. Its centerpiece arrived in 1917, when the New Haven began a locomotive repair shop at the east end of the yard and reached it with a 95-foot turntable from George P. Nichols &amp; Bro. of Chicago, big enough for all but the railroad&rsquo;s longest R-2 and R-3 Mountain type steam engines. The eight-stall wooden roundhouse came down in January 1966. When the table&rsquo;s electric motor quit in the early 1970s, crews turned it with a truck, and fires in November 1976 and April 1988 gutted the back shops; the pit became a dump for the rubble.</p>
<p>Volunteers cleared the overgrowth, dug out the debris by excavator and by hand, swapped the dead motor for a gasoline engine and had the table turning equipment again in the early 2000s; older accounts date the start of that work to 1998. It was listed on the National Register of Historic Places in 2005 and is described as the only intact railroad turntable in Connecticut. A full deck rebuild began in 2018: 76 custom-cut oak timbers, rust coating for the steel, a new deck and handrails, about $30,000 in materials, which the museum&rsquo;s page put at roughly 50% funded and 60% complete.</p>
{photo(P['tt'], 'An orange New Haven diesel switcher parked on a black steel turntable bridge with an arched frame, blue diesel behind it, under a summer sky', 'New Haven 0673 riding the turntable.')}
<p>The Railyard Local also pauses at the fairgrounds pumphouse. The New Haven built it on Segar Street in 1910 to pull water from the Still River into a tower for steam engines, with a 5 horsepower motor started by a float switch. Vandals burned the tower in the 1980s and the roof had caved in by 1997, when volunteers led by John Ivansco, one of the firefighters who answered that tower fire, began saving it. In October 2008 it was moved into the yard onto the foundation of the old sand dryer house. One original wall still carries carved dates, names and daily gallon counts, most of them above 20,000.</p>
{photo(P['pump'], 'Inside a small wooden pump house: a green pump with a large black flywheel, piping, red and blue lamps and a wall of railroad tools', 'The restored pump and tool wall.', 'Philip Beard for the Danbury Railway Museum')}
<p>Two newer rescues are New York Central electrics: S-1 No. 6000/100, built by ALCO and GE in 1904, and T-3a No. 1178/278 from 1926, the type built after the deadly 1902 Park Avenue Tunnel crash pushed steam out of Manhattan. The museum took ownership in June 2013, when they had been stranded on Beacon Island in upstate New York for 20 years, got them off the island in November 2023 and back on live rails in Danbury in January 2024; an NRHS Heritage Grant of $5,000 is going toward restoring them. The museum is also partnering to restore New Haven 0814.</p>
</section>
'''
only2 = only.replace('class="rtt-mp-unique rtt-rv"', 'class="rtt-mp-unique amx-only"')
dm2 = '<aside class="amx amx-dm" aria-label="Don&rsquo;t miss at the Danbury Railway Museum">' + dm + '</aside>\n'

# ---------- 3. Booking ----------
def trip(n, unit, title, when, body, btns, xm=False):
    return (f'<li class="amx-trip{" amx-trip--xmas" if xm else ""}"><div class="amx-trip__n"><b>{n}</b><span>{unit}</span></div><div class="amx-trip__b"><h3>{title}</h3>'
            f'<p class="amx-trip__k">{when}</p><p>{body}</p><div class="amx-trip__act">{btns}</div></div></li>')
ways = ('<section class="rtt-mp-sec amx amx-trips" id="trips" aria-labelledby="dry-ways-h"><h2 id="dry-ways-h">The Railyard Local and the rest of the year</h2>'
        '<p>Outside December, a Danbury visit is admission to the station and yard plus an optional ride ticket bought at the front desk. Three kinds of train time are on offer, and one is for grown-ups who want to drive.</p><ol class="amx-list" role="list">'
 + trip(35, 'minutes, at most', 'The Railyard Local', 'Saturdays and Sundays, early spring through September: 11 am, noon, 1 pm and 2 pm',
        'A tour of the yard from a vintage coach, a caboose or the locomotive cab, with a layover at the turntable and the pumphouse. The trip lasts 30 to 35 minutes. Ride tickets are sold only at the front desk, on top of admission, and whether the cab is offered is decided on the day.',
        '<button type="button" class="amx-btn" data-amx-alert="local-2027">Alert me for spring 2027</button>')
 + trip(10, 'October days', 'Pumpkin Patch Trains', 'October; the museum sells only event tickets on those days',
        'In October the Railyard Local gives way to The Husking Bee, the train to the museum&rsquo;s pumpkin patch. General admission is not sold during the event, and it tends to sell out ahead of the month, so book online once dates appear. See <a href="/halloween-train-rides/connecticut">fall and Halloween train rides in Connecticut</a> for more.',
        fh('664948/', 'Pumpkin Patch Trains on FareHarbor', 'amx-btn', 'pumpkin') + '<button type="button" class="amx-btn" data-amx-alert="pumpkin-2027">Alert me for fall 2027</button>')
 + trip(18, 'and older', 'Your Hand on the Throttle', 'The Throttle Experience; by appointment with the program coordinator',
        'A three and a half hour program for anyone over 18: a classroom session on safety and operating rules, brakeman duties, then running a vintage diesel and making up your own freight train in the yard under a museum engineer. The GE 44-tonner costs $350 and the ALCO RS-1 $400. Call (203) 778-8337 or write to <a href="mailto:HOTT@danburyrail.org">HOTT@danburyrail.org</a>.',
        ext(SITE + 'throttle', 'Throttle program details', 'amx-btn'))
 + '</ol>' + photo(P['rs1'], 'An orange and black New Haven ALCO switcher in low golden evening light on a yard track with coaches behind', 'The ALCO RS-1, the locomotive the throttle program&rsquo;s $400 option puts you in.')
 + '<p>Storytime Express readings for young children, the Steel &amp; Wheels Car Show, Owney RPO Day and the Short Lines &amp; Short Stories Lecture Series fill in the calendar, and the museum&rsquo;s site also lists an Operation Toy Train program; their dates change every year, so check the museum&rsquo;s events calendar.</p></section>\n')

roster = [('New Haven 0673', 'ALCO RS-1, 1948', 'Takes regular turns pulling the Railyard Local; the throttle program&rsquo;s bigger engine.'),
          ('Electric Boat &ldquo;Diane&rdquo;', 'GE 44-tonner, 1947', 'A small shipyard switcher, good for comparing with the big diesels.'),
          ('Pfizer No. 1', 'EMD SW-8, 1953', 'Another plant engine in the ride rotation.'),
          ('New Haven 32', 'Budd RDC-1, 1953', 'A self-propelled rail diesel car that sometimes carries riders.'),
          ('Reading 1547', 'Coach, 1925', 'The oldest-styled seat on the Local.'),
          ('Museum coaches 2001, 2012 and 2015 &ldquo;John E. Flower&rdquo;', 'Coaches, 1922', 'One is named for the museum co-founder.'),
          ('New Haven C-627 and Maine Central 661', 'Cabooses, 1944 and 1940', 'Caboose seats hold 12 riders a trip and are not always running.'),
          ('Canadian National 79462 and Delaware &amp; Hudson 35815', 'Cabooses, 1971 and 1970', 'A Pointe St. Charles caboose and a bay window caboose.'),
          ('Boston &amp; Maine 1455', 'Steam locomotive', 'One of the pieces opened for touring over the years; it wears lights in December.')]
fares = ('<section class="rtt-mp-sec amx amx-cars" id="cars" aria-labelledby="dry-cars-h"><h2 id="dry-cars-h">Admission, ride seats and the cab</h2>'
 '<p>On May 2, 2026 the museum raised general admission for the first time since January 2018, citing operating costs; cab rides and membership dues did not change.</p>'
 '<div class="amx-tbl"><table><caption class="rtt-sr">Danbury Railway Museum regular prices, 2026</caption><thead><tr><th scope="col">Ticket</th><th scope="col">Now</th><th scope="col">Before May 2</th><th scope="col">Riders</th><th scope="col">Notes</th></tr></thead><tbody>'
 '<tr><th scope="row">Admission</th><td>$10</td><td>$7</td><td>3+</td><td>Members and children under 3 free; not sold during Pumpkin Patch or Santa events</td></tr>'
 '<tr><th scope="row">Coach seat</th><td>$5</td><td>$3</td><td>Any</td><td>Railyard Local, added to admission</td></tr>'
 '<tr><th scope="row">Caboose seat</th><td>$5</td><td>$3</td><td>12 max</td><td>Not offered on every trip</td></tr>'
 '<tr><th scope="row">Cab ride</th><td>$20</td><td>$20</td><td>1 to 3</td><td>Depends on equipment and crew; ask at the desk</td></tr>'
 '</tbody></table></div>'
 '<p>The museum swaps equipment on the Local as maintenance requires and does not promise a particular car. These are the pieces its ride page lists, plus a few you will see in the yard:</p>'
 + '<dl class="amx-roster">' + ''.join(f'<div><dt><b>{a}</b><span>{b}</span></dt><dd>{c}</dd></div>' for a, b, c in roster) + '</dl>'
 + '<div class="amx-depots"><div>' + photo(P['steam'], 'A black steam locomotive with a tall stack and silver trim standing in the museum yard next to vintage coaches on a sunny day', 'Steam on display in the yard.')
 + '</div><div>' + photo(P['mn'], 'The noses of a Metro-North FL9 style diesel numbered 413 and a red and silver commuter car side by side in the yard', 'Commuter equipment from the Danbury line&rsquo;s later years.') + '</div></div>'
 + '<p class="amx-note">Prices and roster from the museum&rsquo;s Hours &amp; Admission and Train Rides pages, read December 8, 2026.</p></section>\n')

ycal = [('January to March', 'Station and yard open Saturdays and Sundays, 10 am to 4 pm; no rides. Closed New Year&rsquo;s Day, MLK Day and Presidents Day'),
        ('Early spring to September', 'The Railyard Local runs weekends at 11, 12, 1 and 2; closed Easter, Memorial Day, July 4 and Labor Day'),
        ('October', 'Pumpkin Patch Trains on event tickets; closed Columbus Day'),
        ('November', 'Open Veterans Day 10 to 4; closed Thanksgiving Day'),
        ('Thanksgiving weekend to December 25', 'First Gift Express ticket holders only; in 2026 trains ran November 28 to December 21')]
opts = [('gift-2027', 'First Gift Express 2027', True), ('local-2027', 'Railyard Local spring opening', False), ('pumpkin-2027', 'Pumpkin Patch Trains', False),
        ('events-2027', 'Car show, Owney Day and lectures', False)]
year = f'''<section class="rtt-mp-sec amx amx-year" id="year" aria-labelledby="dry-year-h"><h2 id="dry-year-h">Danbury&rsquo;s twelve months and ticket alerts</h2>
<p>The museum is one of the few in the region open all year, but what you can do depends on the month. Weather days follow the Danbury school district: if schools open late or close, so does the museum.</p>
<ul class="amx-cal" role="list">{''.join(f'<li><b>{a}</b><span>{b}</span></li>' for a, b in ycal)}</ul>
<form class="amx-alert" id="ticket-alerts" novalidate aria-labelledby="dry-alert-h"><h3 id="dry-alert-h">Get a note when Danbury tickets open</h3><p>The First Gift Express has sold out three years running, so the first days of sales matter. Pick what you care about and we send one short email when it goes on sale.</p>
<fieldset><legend class="rtt-sr">Events to hear about</legend>{''.join(f'<label><input type="checkbox" name="s" value="{v}"{" checked" if c else ""}><span>{l}</span></label>' for v, l, c in opts)}</fieldset>
<div class="amx-alert__row"><label class="rtt-sr" for="amx-email">Your email</label><input id="amx-email" type="email" autocomplete="email" inputmode="email" placeholder="you@example.com" required><button type="submit" class="amx-btn amx-btn--go"><span>Tell me first</span></button></div><p class="amx-alert__err" role="alert"></p><p class="amx-alert__fine">Sent by Rally Takes the Train, an independent family train guide; the Danbury Railway Museum does not run this list. One click unsubscribes. <a href="/privacy">How we handle email</a></p><p class="amx-alert__ok" role="status" hidden></p></form></section>
'''

# ---------- 4. Kids, before you go ----------
kids = f'''<section class="rtt-mp-sec amx" id="kids" aria-labelledby="dry-kids-h"><h2 id="dry-kids-h">Matching the yard to your child</h2>
<ul class="amx-age" role="list"><li><b>Under 2</b><span>Free on the First Gift Express (book the toddler seat anyway) and free at the door all year until age 3. The station play area beside the model railroads is the place to let them loose.</span></li>
<li><b>2 to 6</b><span>The age the First Gift Express is built for: a short ride, then Santa with a present in hand. In summer the Railyard Local is the right length, and Storytime Express is aimed at this group.</span></li>
<li><b>7 to 12</b><span>A caboose seat on the Local, a lap of the turntable and a look inside the pumphouse at the carved gallon counts. Ask whether any yard equipment is open to walk through.</span></li>
<li><b>Teens and grown-up fans</b><span>The cab ride for 1 to 3 people, the research library and, from 18, Your Hand on the Throttle.</span></li></ul>
{photo(P['window'], 'Two young boys and their parents looking out of the window of a silver Rail Diesel Car, one parent taking a photo', 'A family aboard the Rail Diesel Car during the Santa Trains.')}
<p>Two details catch families out. The trains themselves are not wheelchair accessible because of their age, so plan to lift small children and fold strollers before boarding, even though the station and yard are accessible. And on the 5, 6:30 and 8 pm Santa departures it is properly dark in the yard; that is when the lights look best, and also when tired toddlers fade.</p></section>
'''

MAPL = 'https://www.google.com/maps/search/?api=1&amp;query=Danbury%20Railway%20Museum%2C%20120%20White%20Street%2C%20Danbury%2C%20CT%2006810'
before = f'''<section class="rtt-mp-sec amx" id="before" aria-labelledby="dry-before-h"><h2 id="dry-before-h">White Street, Uncle Sam and the Patriot Garage</h2>
<div class="amx-depots"><div><h3>Driving</h3><p>The museum is at 120 White Street, on the corner of Patriot Drive, beside the world&rsquo;s tallest Uncle Sam statue. From the west take I-84 East to Exit 5, keep right to the light, go right on Main Street, and turn left onto White Street at the fourth light. From the east take I-84 West to Exit 6, go left, straight through two lights, left on Balmforth, then left on White Street. {ext(MAPL, "Open in Maps")}</p></div>
<div><h3>By train</h3><p>Metro-North&rsquo;s Danbury station at 1 Patriot Drive is a short walk south of the museum, and the museum takes part in Metro-North&rsquo;s One Day Getaway discount program. Arriving by rail at a railway museum is half the fun for a train-mad child.</p></div></div>
<ul class="amx-dos" role="list"><li><b>Parking.</b> The museum lot is fine most days but fills fast during events. The Patriot Garage on Patriot Drive is $3 for the day, and the museum validates for $1 off on weekends. On Sundays the Metro-North station lot is free. Large motor homes struggle to park.</li><li><b>Book Santa online.</b> First Gift Express seats are reservation only, close online 10 hours before departure and are never sold at the door.</li><li><b>Regular ride tickets are the opposite.</b> Railyard Local seats are sold only at the front desk on the day.</li><li><b>Wrap the gift first.</b> If you choose BYOP, bring the present wrapped and labeled.</li><li><b>Accessibility.</b> Station and yard are wheelchair accessible; the historic trains are not. Call (203) 778-8337 to talk through a visit.</li><li><b>Holidays.</b> Closed on most major holidays; see the year above. Hours can change for special events.</li><li><b>Gift shop and library.</b> The shop sits in the old baggage room; write to giftshop@danburyrail.org or library@danburyrail.org with questions. Postal mail goes to P.O. Box 90, Danbury, CT 06813.</li></ul>
<div class="rtt-mp-panel amx-glance">{glance}<p class="rtt-mp-checked">Hours, prices and policies as the museum posts them, checked December 8, 2026. Confirm before you go.</p>{hl}</div>{contact}</section>
'''

support = f'''<section class="rtt-mp-sec amx" id="people" aria-labelledby="dry-people-h"><h2 id="dry-people-h">Who keeps the turntable turning</h2>
<p>The Danbury Railway Museum is a 501(c)(3) nonprofit staffed entirely by volunteers. They restore equipment, crew the trains, run the front desk and gift shop, guide tours and keep the library; training is given on the job for every role, train crew included. Memberships, donations, grants and admissions pay for it, and the First Gift Express is its Christmas fundraiser. Members get in free, get event discounts and, through a partnership with the Railroad Museum of New England, extra benefits in Thomaston.</p>
<div class="amx-trip__act">{ext(SITE + "donate", "Donate", "amx-btn")}{ext(SITE + "volunteer", "Volunteer", "amx-btn")}{ext(SITE + "membership", "Membership", "amx-btn")}{ext(SITE + "electrics", "Help the NYC electrics", "amx-btn")}</div></section>
'''

share = '''<aside class="amx amx-share" aria-labelledby="dry-share-h" data-ke-skip><img src="''' + SQ + '''1790815244769-M9SMSPUBXVYK0TXUQFY9/IMG_8206_sm.jpg?format=750w" alt="" width="750" height="500" loading="lazy" decoding="async"><div><h2 id="dry-share-h">Planning this with grandparents or friends?</h2><p>Send one link with the open December 21 times, the gift menu and the parking tip.</p><div class="amx-share__b"><button type="button" class="amx-btn amx-btn--go" data-amx-share="native" hidden>Share</button><button type="button" class="amx-btn" data-amx-share="copy">Copy link</button>''' + ''.join(
    f'<a class="amx-chip" data-amx-share="{k}" data-ke-skip data-no-rbo' + ('' if k in ('sms', 'email') else ' target="_blank" rel="noopener"') + f' href="#">{l}</a>'
    for k, l in [('sms', 'Text'), ('whatsapp', 'WhatsApp'), ('facebook', 'Facebook'), ('pinterest', 'Pinterest'), ('email', 'Email'), ('x', 'X'), ('threads', 'Threads'), ('bluesky', 'Bluesky'), ('reddit', 'Reddit')]) + '</div></div></aside>\n'

osrc = between(O, '<details class="rtt-post__box rtt-mu-src">', '</details>')
olis = re.findall(r'<li>.*?</li>', osrc)
srcs = [(SITE + 'santa', 'Santa Trains'), (SITE + 'hours', 'Hours &amp; Admission'), (SITE + 'rides', 'Train Rides'), (SITE + 'about', 'About Us'),
        (SITE + 'unionstation', 'Union Station'), (SITE + 'turntable', 'Turntable'), (SITE + 'pumphouse', 'Fairgrounds Pumphouse'), (SITE + 'electrics', 'NYCS Electrics'),
        (SITE + 'throttle', 'Your Hand on the Throttle'), (SITE + 'directions', 'Directions')]
src = ('<details class="rtt-post__box rtt-mu-src"><summary class="rtt-post__box-k">Sources</summary><ul>' + ''.join(olis) + ''.join(f'<li><a href="{h}" target="_blank" rel="noopener">Danbury Railway Museum: {t}{NT}</a></li>' for h, t in srcs)
       + f'<li><a href="{FHB}{IT}/calendar/2026/12/{TAG}" target="_blank" rel="noopener sponsored" data-ke-skip data-no-rbo>The First Gift Express on FareHarbor{NT}</a></li>'
       + '</ul><p>Dates, seat status, fares, gift prices and policies come from the museum&rsquo;s own pages and its FareHarbor booking pages, read December 8, 2026. History is from the museum&rsquo;s About, Union Station, Turntable and Pumphouse pages, with some details first found on Wikipedia. Photos are the museum&rsquo;s own, two by Philip Beard.</p></details>')

FAQ = [
 ('Does the Danbury Railway Museum have a Christmas train in 2026?', f'Yes, the First Gift Express, the museum&rsquo;s Santa Train fundraiser. It ran Saturdays and Sundays from November 28 to December 20 plus Monday, December 21, 2026. On December 8 every weekend departure was sold out and only the 2 pm and 3:30 pm trains on December 21 were open. <a href="{RIDE_PAGE}">Our Danbury Santa train guide</a> has more.'),
 ('How much are Danbury Railway Museum Santa Train tickets?', 'For 2026, $30 for adults 18 and up and $30 for children 2 to 17, or $31.80 each with fees; children under 2 ride free. Museum admission is included. You either bring a wrapped present for each child or add one from the gift menu, which ran from $8.99 to $479.99.'),
 ('How do I buy Danbury Railway Museum tickets?', 'Santa and Pumpkin Patch tickets are sold only online through the museum&rsquo;s FareHarbor booking pages, and Santa bookings close 10 hours before each departure. Regular admission and Railyard Local ride tickets are sold at the front desk on the day; cab rides are confirmed there too.'),
 ('What happens on the Danbury Santa train?', 'You check in at the 1903 station, write a letter to Santa at the coloring table, see the model railroads, take a very short ride through the yard in a 1950s Rail Diesel Car, then meet Santa and Mrs. Claus back at the station, where your child gets the gift you arranged. Hot chocolate and a cookie follow in the yard.'),
 ('How long is the First Gift Express?', 'The train part is very short, a loop around the yard. Departures are spaced 90 minutes apart (2, 3:30, 5, 6:30 and 8 pm), which gives a sense of the whole visit with check-in, Santa and cocoa. There is no 8 pm train on Sundays or December 21.'),
 ('Are walk-ins allowed for the Danbury Santa Train?', 'No. The museum preps each child&rsquo;s gift ahead of time, so the event is reservation only and walk-in sales are not offered. From Thanksgiving weekend through Christmas Day the museum admits only Santa Train ticket holders.'),
 ('What are the Danbury Railway Museum hours?', 'Saturdays and Sundays from 10 am to 4 pm, year-round, except closed on most major holidays and open only to Santa ticket holders from Thanksgiving weekend through December 25. If Danbury schools open late or close for weather, the museum does too.'),
 ('How much is admission to the Danbury Railway Museum?', 'Since May 2, 2026, $10 for everyone 3 and older; members and children under 3 are free. Railyard Local seats in a coach or caboose are $5 more, and a locomotive cab ride is $20 per person. General admission is not sold during Pumpkin Patch or Santa events.'),
 ('When does the Railyard Local run?', 'Saturdays and Sundays from early spring through September at 11 am, noon, 1 pm and 2 pm. The ride lasts 30 to 35 minutes with a stop at the turntable and pumphouse. October belongs to the Pumpkin Patch Trains and December to the Santa trains.'),
 ('Can adults drive a train at the Danbury Railway Museum?', 'Yes, through Your Hand on the Throttle, for anyone over 18. The three and a half hour session covers safety, brakeman work and running a vintage diesel to build your own freight train. It costs $350 on the GE 44-tonner or $400 on the ALCO RS-1; book through (203) 778-8337 or HOTT@danburyrail.org.'),
 ('Where do you park for the Danbury Railway Museum?', 'Use the museum lot at 120 White Street on normal days. During events it fills quickly, so use the Patriot Garage on Patriot Drive ($3 for the day, $1 off with museum validation on weekends) or, on Sundays, the free lot at the Metro-North station.'),
 ('Can you take Metro-North to the Danbury Railway Museum?', 'Yes. The Danbury station on Metro-North&rsquo;s Danbury Line is at 1 Patriot Drive, a short walk south of the museum, and the museum is part of Metro-North&rsquo;s One Day Getaway discount program.'),
 ('Is the Danbury Railway Museum wheelchair accessible?', 'The station and the railyard are wheelchair accessible. Because of their age, the historic trains are not, so riders need to manage the steps into the cars. Call (203) 778-8337 before visiting to plan around mobility needs.'),
 ('Was Strangers on a Train filmed at the Danbury station?', 'Yes. Alfred Hitchcock filmed scenes for his 1951 film on the curved platform of Danbury&rsquo;s Union Station, which played &ldquo;Metcalf Station.&rdquo; The 1903 depot is now the museum and has been on the National Register of Historic Places since 1986.'),
 ('What is special about the Danbury turntable?', 'It is described as the only intact railroad turntable in Connecticut. The 95-foot table was built for the New Haven&rsquo;s 1917 engine house; the roundhouse was razed in 1966 and fires in 1976 and 1988 destroyed the back shops. Volunteers dug it out and had it turning again in the early 2000s, and it joined the National Register in 2005.'),
 ('When was the Danbury Railway Museum founded?', 'It was incorporated in March 1994, after talks between the city and the Railroad Museum of New England fell through. It started in a storefront at 16 Ives Street, the restored station was rededicated in late 1995 before about a thousand people, and the museum moved in during April 1996.'),
 ('How can I volunteer at the Danbury Railway Museum?', 'The museum is run entirely by volunteers and trains people on the job for every role, from the front desk and gift shop to restoration and train crew. Use the Volunteer page on danburyrail.org; for membership, which brings free admission, write to members@danburyrail.org.'),
 ('What train museums are near the Danbury Railway Museum?', 'The SoNo Switch Tower Museum in South Norwalk is about 21 miles away, the Railroad Museum of New England and the Naugatuck Railroad in Thomaston about 27, the Shore Line Trolley Museum in East Haven about 32, and the Trolley Museum of New York in Kingston about 45 miles.'),
]
strip = lambda s: H.unescape(re.sub(r'<[^>]+>', '', s))
faq = (f'<h2 id="faq">Danbury Railway Museum and its Santa trains: <em>{len(FAQ)} questions answered</em></h2><div class="rtt-post__faq">'
       + ''.join(f'<details id="faq-{i+1}"><summary>{q}</summary><p>{a}</p></details>' for i, (q, a) in enumerate(FAQ)) + '</div>')
toc = '<nav class="rtt-post__toc" aria-label="On this page"><p>On this page</p><ol>' + ''.join(f'<li><a href="#{a}">{b}</a></li>' for a, b in [
    ("christmas", "First Gift Express"), ("story", "Union Station"), ("museum", "The museum&rsquo;s start"), ("yard", "Turntable and yard"), ("trips", "Rides all year"),
    ("cars", "Prices and roster"), ("year", "Months and alerts"), ("kids", "By age"), ("before", "Getting there"), ("nearby", "Nearby"), ("faq", "Questions")]) + '</ol></nav>'

# ---------- JSON-LD ----------
ld = json.loads(re.search(r'<script type="application/ld\+json">([\s\S]*?)</script>', O).group(1))
OP = {"@id": U + '#operator'}
STN = {"@type": "Place", "name": "Danbury Union Station (Danbury Railway Museum)", "address": {"@type": "PostalAddress", "streetAddress": "120 White Street", "addressLocality": "Danbury", "addressRegion": "CT", "postalCode": "06810", "addressCountry": "US"}}
FHU = f'https://fareharbor.com/embeds/book/danburyrail/items/{IT}/calendar/2026/12/'
def tt(idk, name, desc, url, offers, dur=None, extra=None):
    n = {"@type": "TouristTrip", "@id": U + '#trip-' + idk, "name": name, "description": desc, "provider": OP, "touristType": "Families", "itinerary": STN, "offers": offers}
    if dur: n["duration"] = dur
    if extra: n.update(extra)
    return n
trips = [
 tt('first-gift-express', 'The First Gift Express', 'Santa Train fundraiser at the Danbury Railway Museum: check-in at the 1903 Union Station, a very short ride through the railyard in a restored 1950s Rail Diesel Car, then a meet and greet where Santa and Mrs. Claus give each child a pre-arranged gift, with hot chocolate and a cookie afterward. 2026 dates: November 28 to December 20 on weekends and Monday, December 21; departures 2, 3:30, 5, 6:30 and 8 pm.', FHU,
    {"@type": "AggregateOffer", "lowPrice": 0, "highPrice": 31.8, "priceCurrency": "USD", "url": FHU, "availability": "https://schema.org/LimitedAvailability"}),
 tt('railyard-local', 'The Railyard Local', 'A 30 to 35 minute train ride around the Danbury railyard in a vintage coach, caboose or locomotive cab, with a layover at the turntable and the fairgrounds pumphouse. Saturdays and Sundays, early spring through September, at 11 am, noon, 1 pm and 2 pm.', SITE + 'rides',
    {"@type": "AggregateOffer", "lowPrice": 5, "highPrice": 20, "priceCurrency": "USD", "url": SITE + 'rides', "availability": "https://schema.org/PreOrder", "description": "Plus museum admission; sold at the front desk"}, 'PT35M'),
 tt('pumpkin-patch', 'Pumpkin Patch Trains', 'October trains on The Husking Bee to the museum pumpkin patch; event tickets only, sold online.', SITE + 'pumpkin',
    {"@type": "Offer", "url": SITE + 'pumpkin', "availability": "https://schema.org/PreOrder"}),
]
for n in ld['@graph']:
    ts = n.get('@type'); ts = ts if isinstance(ts, list) else [ts]
    if n.get('@type') == 'Book':
        n['sameAs'] = [s for s in n.get('sameAs', []) if 'amazon' not in s]
        n['workExample'] = [w for w in n.get('workExample', []) if 'amazon' not in json.dumps(w)]
    if n.get('@id') == U + '#museum':
        n['description'] = 'All-volunteer railway museum in Danbury, Connecticut, founded in 1994 in the restored 1903 Union Station, with a 10-acre, 15-track railyard of more than 70 pieces of equipment, the only intact railroad turntable in Connecticut, the Railyard Local yard train and the First Gift Express Santa trains in December.'
        n['foundingDate'] = '1994'
        n['openingHoursSpecification'] = [{"@type": "OpeningHoursSpecification", "dayOfWeek": ["https://schema.org/Saturday", "https://schema.org/Sunday"], "opens": "10:00", "closes": "16:00", "description": "Year-round; closed most major holidays; Santa Train ticket holders only from Thanksgiving weekend through December 25"}]
        n['priceRange'] = '$5 to $31.80'
        n['isAccessibleForFree'] = False
        n['publicAccess'] = True
        n['additionalProperty'] = [{"@type": "PropertyValue", "name": a, "value": b} for a, b in [
            ("General admission", "$10 ages 3 and up since May 2, 2026; members and under 3 free"),
            ("Railyard Local", "Coach or caboose seat $5, locomotive cab ride $20, plus admission; weekends early spring through September at 11, 12, 1 and 2"),
            ("First Gift Express 2026", "$30 adults 18+ and children 2 to 17 ($31.80 with fees), under 2 free; November 28 to December 21"),
            ("Your Hand on the Throttle", "Ages 18+, GE 44-tonner $350, ALCO RS-1 $400"),
            ("Turntable", "95-foot George P. Nichols turntable of 1917, National Register 2005"),
            ("Accessibility", "Station and railyard wheelchair accessible; historic trains are not")]]
        n['image'] = [P['night'][0], P['tt'][0], P['station'][0]]
        n['makesOffer'] = [{"@type": "Offer", "itemOffered": {"@id": t["@id"]}} for t in trips]
    if n.get('@id') == U + '#operator':
        n['foundingDate'] = '1994-03'
        n['founder'] = [{"@type": "Person", "name": "Peter Cornwall"}, {"@type": "Person", "name": "John Flower"}]
        n['nonprofitStatus'] = 'https://schema.org/Nonprofit501c3'
    if 'WebPage' in ts:
        n['dateModified'] = '2026-12-08'; n['lastReviewed'] = '2026-12-08'
        n['speakable'] = {"@type": "SpeakableSpecification", "cssSelector": [".rtt-post__lede", "#christmas .dry-board", "#christmas .amx-tbl"]}
    if 'BlogPosting' in ts:
        n['dateModified'] = '2026-12-08'
        n['keywords'] = "Danbury Railway Museum, Danbury Railway Museum tickets, Danbury Santa train, Danbury Christmas train, First Gift Express, Santa train Danbury CT, Railyard Local, Danbury Union Station, Danbury turntable, Connecticut train museum"
        n.pop('wordCount', None)
    if 'FAQPage' in ts:
        n['mainEntity'] = [{"@type": "Question", "@id": f"{U}#faq-{i+1}", "url": f"{U}#faq-{i+1}", "name": strip(q), "answerCount": 1, "acceptedAnswer": {"@type": "Answer", "url": f"{U}#faq-{i+1}", "text": strip(a)}} for i, (q, a) in enumerate(FAQ)]
ld['@graph'] += trips
assert not any(n.get('@type') == 'Event' for n in ld['@graph'])
LDS = json.dumps(ld, ensure_ascii=False)
assert 'amazon' not in LDS.lower()
LD = '<script type="application/ld+json">' + LDS.replace('</', '<\\/') + '</script>'

# ---------- CSS / JS from A&M ----------
FONT = between(AM, '<link rel="preconnect" href="https://fonts.googleapis.com">', 'display=swap">')
CSS = between(AM, '<style id="amx-css">', '</style>')
REP = between(AM, '<style id="amx-repair-css">', '</style>').replace('#rtt-mp-arkansas-and-missouri-railroad-springdale', '#rtt-mp-' + SLUG)
JS = between(AM, '<script id="amx-js">', '</script>')
REP = '\n'.join(l for l in REP.split('\n') if not any(k in l for k in ('rtt-s1', 'rtt-look-inside', 'rtt-mp-rally', 'rtt-free', 'rtt-book')))
for a, b in [('NAMES={"fall":"Fall foliage trains","van-buren-winslow":"Van Buren to Winslow","springdale-van-buren":"Springdale to Van Buren","spring":"Spring trains and holidays","holiday-express":"Holiday Express 2027"}',
              'NAMES={"gift-2027":"First Gift Express 2027","local-2027":"Railyard Local spring opening","pumpkin-2027":"Pumpkin Patch Trains","events-2027":"Car show, Owney Day and lectures"}'),
             ('arkansas-and-missouri-railroad-springdale', SLUG),
             ('"Arkansas & Missouri Railroad: train rides from Springdale and Van Buren, cars and fares"', '"Danbury Railway Museum: First Gift Express Santa trains, Railyard Local and admission"'),
             ('"arkansas-missouri"', '"danbury-railway"'), ('"amx-1"', '"amx-danbury-1"'), ('"ar-springdale"', '"ct-danbury"'),
             ('"Arkansas & Missouri Railroad"', '"Danbury Railway Museum"'), ('"Springdale"', '"Danbury"'), ('"Arkansas"', '"Connecticut"'),
             ('"Pick at least one trip."', '"Choose at least one event."'),
             ('"The trips, cars and fares for the A&M train: "', '"Santa train times, gift menu and parking for the Danbury Railway Museum: "')]:
    assert a in JS, a[:50]; JS = JS.replace(a, b)
assert 'Springdale' not in JS and 'arkansas' not in JS.lower()
EXTRA = '''<style id="amx-css-dry">
.rtt-post.rtt-post .amx a:not(.amx-btn):not(.amx-chip):not(.amx-link):not(.rtt-post__btn){color:var(--red)}
.rtt-post.rtt-post section.amx>h2 em,.rtt-post.rtt-post h2#faq em{font-style:normal}
.amx-trip__act{display:flex;flex-wrap:wrap;gap:10px;margin-top:14px}
.rtt-post.rtt-post .amx .amx-trip__n b{font-size:clamp(30px,6vw,44px)}
.rtt-post.rtt-post.amx-page .dry-board>li>span{display:flex;flex-wrap:wrap;gap:8px}
.rtt-post.rtt-post.amx-page .dry-board .dry-gone{opacity:.55;background:transparent;border-style:dashed;cursor:default}
.rtt-post.rtt-post.amx-page .amx .dry-board a.amx-chip.dry-open,.rtt-post.rtt-post.amx-page .amx .dry-board a.amx-chip.dry-open:visited{background:#1f3326!important;color:#fff!important;border-color:#1f3326!important;font-weight:700}
.rtt-post.rtt-post.amx-page ol.amx-steps{list-style:none;margin:18px 0;padding:0!important;counter-reset:dst;display:grid;gap:12px}
.rtt-post.rtt-post.amx-page ol.amx-steps>li{counter-increment:dst;position:relative;padding:14px 16px 14px 58px!important;background:var(--tint);border-radius:12px;line-height:1.55}
.rtt-post.rtt-post.amx-page ol.amx-steps>li::before{content:counter(dst);position:absolute;left:14px;top:12px;width:32px;height:32px;border-radius:50%;background:var(--red);color:#fff;font-weight:800;display:flex;align-items:center;justify-content:center}
.rtt-post.rtt-post.amx-page .amx-depots .amx-ph img{width:100%;height:auto}
.rtt-post.rtt-post.amx-page .amx-tbl table{table-layout:fixed}
.rtt-post.rtt-post.amx-page .amx-tbl th,.rtt-post.rtt-post.amx-page .amx-tbl td{min-width:0;overflow-wrap:anywhere}
</style>'''

NEW = (top + '<div class="rtt-post rtt-mu-page rtt-mp amx-page">' + toc + xmas + story + only2 + dm2 + ways + fares + year + kids + before + support + near + share + '</div>\n'
       + '<div class="rtt-post rtt-mu-page rtt-mp amx-page amx-tail">' + more + claim + src + faq
       + '<nav class="rtt-route-crumb" aria-label="Back"><a href="/museums/train-museums-connecticut"><span aria-hidden="true">&larr;</span> All train museums in Connecticut</a></nav>\n</div>\n'
       + LD + '\n' + FONT + CSS + JS + REP + EXTRA + '\n' + XL)
for bad in ['rtt-s1', 'rtt-look-inside', 'rtt-mp-rally', 'amazon.com', 'barnesandnoble', '/coloring-pages', '—', '–', 'magical', 'Magical', 'I ride a train in my book']:
    assert bad not in NEW.replace(LD, ''), bad
vis = H.unescape(re.sub(r'<[^>]+>', ' ', re.sub(r'<(script|style|svg)\b[\s\S]*?</\1>', ' ', NEW)))
assert '!' not in vis, vis[vis.index('!') - 80: vis.index('!') + 20]
assert ' - ' not in vis, vis[vis.index(' - ') - 80: vis.index(' - ') + 20]
for m in re.findall(r'<a [^>]*href="https://fareharbor[^"]*"[^>]*>', NEW):
    assert 'asn=fhdn' in m and 'target="_blank"' in m and 'noopener sponsored' in m and 'data-ke-skip' in m and 'data-no-rbo' in m, m
open(W + 'body.html', 'w').write(NEW)
print(len(NEW), NEW.count('asn=fhdn'), len(FAQ))
