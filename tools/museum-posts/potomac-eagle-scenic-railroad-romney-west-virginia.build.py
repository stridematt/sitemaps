import json, re, html as H, datetime, math
SLUG = 'potomac-eagle-scenic-railroad-romney-west-virginia'
U = 'https://www.rallytakesthetrain.com/museums/' + SLUG
W = '/home/claude/museum-work/' + SLUG + '/'
OLD = open(W + 'orig.html').read()
AM = open(W + 'am.html').read()
CSS = re.search(r'<style id="amx-css">[\s\S]*?</style>', AM).group(0)
NT = '<span class="rtt-sr"> (opens in a new tab)</span>'
TAG = 'asn=fhdn&amp;asn-ref=rallytakesthetrain-usd&amp;ref=rallytakesthetrain-usd'
FHQ = '?' + TAG + '&amp;full-items=yes&amp;flow=no'
FHB = 'https://fareharbor.com/embeds/book/potomaceagle/items/'
SP = ' target="_blank" rel="noopener sponsored" data-ke-skip data-no-rbo'
def ext(href, label, cls='amx-link'): return f'<a class="{cls}" href="{href}" target="_blank" rel="noopener">{label}{NT}</a>'
def fh(path, label, key, cls='amx-btn amx-btn--go'): return f'<a class="{cls}" href="{FHB}{path}{FHQ}"{SP} data-amx-book="{key}">{label}{NT}</a>'
def chip(pk, av, label, key):
    if av < 0: return f'<a class="amx-chip" href="{FHB}{pk}/calendar/2026/12/{FHQ}"{SP} data-amx-book="{key}">{label}{NT}</a>'
    return f'<a class="amx-chip" href="{FHB}{pk}/availability/{av}/book/{FHQ}"{SP} data-amx-book="{key}">{label}{NT}</a>'
def alert(key, label): return f'<button type="button" class="amx-link" data-amx-alert="{key}">{label}</button>'
FS = 'https://cdn.filestackcontent.com/rotate=deg:exif/resize=width:1200/'
def fig(h, w, hh, alt, cap, credit='Potomac Eagle Scenic Railroad'):
    return f'<figure class="amx-ph"><img src="{FS}{h}" width="{w}" height="{hh}" alt="{alt}" loading="lazy" decoding="async"><figcaption>{cap} <span>Photo: {credit}</span></figcaption></figure>'
XPAGE = '/christmas-train-rides/west-virginia/north-pole-express-romney'

# ---------------- top block: verbatim except dated lines, panel fares and the book promos ----------------
i_end = OLD.find('<div class="rtt-mp-adult"><!-- /rtt-post: flip book sits outside the article styles -->')
assert i_end > 0
top = OLD[:i_end]
def rep(a, b, cnt=1):
    global top
    assert top.count(a) == cnt, (a[:70], top.count(a)); top = top.replace(a, b)
k0 = top.find('<div class="kz-rally">'); k1 = top.find('<details class="kz-src">', k0)
seg = top[k0:k1]; assert 'I ride a train in my book' in seg
seg2 = seg.replace('<h2 data-say>I ride a train in my book, too!</h2>', '<h2 data-say>Color the Potomac Eagle at home</h2>')
a = "<p data-say>In my book, I take my very first train ride to visit my grand-paw-rents, and the big train steps are so tall that Dad gives me a boost. On the Potomac Eagle&#x27;s Trough trips, you can look out from your seat at the river and the canyon walls and hunt for a bald eagle. Download my Potomac Eagle Scenic Railroad coloring book to keep exploring at home!</p>"
assert a in seg2
seg2 = seg2.replace(a, "<p data-say>On the Potomac Eagle&#x27;s Trough trips, you can look out from your seat at the river and the canyon walls and hunt for a bald eagle. Kelsey drew a coloring book just for this railroad, so print it out and color the green and gold engine, the dining cars and the eagles at home.</p>")
seg2 = seg2.replace('<a class="kz-btn kz-btn--ghost" href="https://www.amazon.com/dp/B0BLJG8VKL" target="_blank" rel="noopener">Get the book</a>', '')
assert 'amazon' not in seg2.lower() and 'my book' not in seg2 and 'coloring book' in seg2
top = top[:k0] + seg2 + top[k1:]
m = re.search(r'<img src="https://res.cloudinary.com/hxoymedx/image/upload/f_auto,q_auto,c_limit,w_800/v1791348614/Rally_Takes_The_Train.jpg"[^>]*>', top)
top = top[:m.start()] + '<img src="https://cdn.filestackcontent.com/rotate=deg:exif/resize=width:672/E60QGh1ZR1qXMMG9ynGu" alt="The green and gold Potomac Eagle diesel No. 722 coming around a curve between tall green trees" width="336" height="336" style="object-fit:cover" loading="lazy">' + top[m.end():]
rep('Updated October 19, 2026 &middot; 17 min read', 'Updated December 8, 2026 &middot; 19 min read')
rep('<dd>As of October 2026 (America 250 rates): Green Spring from $49, North Pole Express from $62 adults and $52 children, Trough Canyon from $74, Holiday Trough from $89, All Day Petersburg from $114</dd>',
    '<dd>North Pole Express $77 adults and $67 children 2 to 16 in Standard Coach, $87 and $77 in First Class; Holiday Trough $89 to $149 per adult at the 2026 America 250 rates; Green Spring from $49 and Trough Canyon from $74 in 2026</dd>')
rep('<dd>Scheduled departures only; see the 2026 schedule on the railroad&#x27;s site</dd>', '<dd>Scheduled departures only; the ticket office in the blue caboose opens one hour before each train</dd>')
rep('Hours and prices as the railroad posts them, checked October 19, 2026. Confirm before you go.', 'Fares from the railroad&rsquo;s excursion pages and FareHarbor booking pages, checked December 8, 2026. Confirm before you go.')
assert 'amazon.com' not in top.lower() and 'rtt-s1' not in top and 'Rally_Takes_The_Train.jpg' not in top and '/coloring-pages' not in top

# ---------------- Christmas ----------------
CAL = {}
for pk in (368992, 369003):
    d = json.load(open(W + f'cal_{pk}_12.json'))
    for wk in d['calendar']['weeks']:
        for day in wk['days']:
            if day['month'] != 'current': continue
            for a in day['availabilities']:
                CAL[(pk, day['at'], a['start_at'][11:16])] = (a['pk'], a['is_sold_out'])
SCHED = {'2026-12-11': ['17:00', '19:00'], '2026-12-12': ['13:00', '15:00', '17:00', '19:00'], '2026-12-13': ['13:00', '15:00', '17:00', '19:00'], '2026-12-14': ['15:00', '17:00', '19:00'], '2026-12-15': ['15:00', '17:00', '19:00'], '2026-12-16': ['15:00', '17:00', '19:00'], '2026-12-17': ['15:00', '17:00', '19:00'], '2026-12-18': ['17:00', '19:00'], '2026-12-19': ['13:00', '15:00', '17:00', '19:00'], '2026-12-20': ['13:00', '15:00', '17:00', '19:00'], '2026-12-21': ['13:00', '15:00', '17:00', '19:00'], '2026-12-22': ['13:00', '15:00', '17:00', '19:00'], '2026-12-23': ['13:00', '15:00', '17:00', '19:00'], '2026-12-27': ['15:00', '17:00'], '2026-12-28': ['17:00'], '2026-12-29': ['15:00', '17:00'], '2026-12-30': ['15:00', '17:00']}
HR = {'13:00': '1 pm', '15:00': '3 pm', '17:00': '5 pm', '19:00': '7 pm'}
rows = ''; nopen = {368992: 0, 369003: 0}
for dt, times in SCHED.items():
    dd = datetime.date.fromisoformat(dt); lab = dd.strftime('%a, Dec. ') + str(dd.day)
    cells = []
    for pk, key in ((368992, 'npe-coach'), (369003, 'npe-first')):
        cs = ''
        for t in times:
            v = CAL.get((pk, dt, t))
            other = CAL.get((369003 if pk == 368992 else 368992, dt, t))
            if v and not v[1]:
                cs += chip(pk, v[0], HR[t], key); nopen[pk] += 1
            elif v and v[1]: cs += f'<span class="amx-chip pex-full">{HR[t]} sold out</span>'
            elif other: cs += f'<span class="amx-chip pex-full">{HR[t]} full</span>'
            else: cs += f'<span class="amx-chip pex-full">{HR[t]} not listed</span>'
        cells.append(cs)
    rows += f'<li><b>{lab}</b><span class="pex-c"><i>Coach</i>{cells[0]}</span><span class="pex-c"><i>First</i>{cells[1]}</span></li>'
print('open', nopen)

HT = [('Superior Dining', 373764, '$149', '$199', '17 and up', 'Four courses on Chesapeake and Ohio china, lounge cars with loveseats and tables'),
      ('Club Service', 448601, '$144', '$169', '17 and up', 'Five courses of holiday hors d&rsquo;oeuvres and desserts in 1950s club cars lit with Christmas lights'),
      ('Premium Dining', 373770, '$114', '$134', 'All ages', 'Plated holiday meal at two and four tops in 1947 cars, climate controlled'),
      ('Standard Dining', 749120, '$89', '$106', 'All ages', 'Bagged lunch at tables in vintage cars with windows that open; heat in cold weather')]
HTD = {373764: ['11', '18', '28', '31'], 448601: ['11', '18', '28', '31'], 373770: ['11', '28', '31'], 749120: ['11', '18', '28', '31']}
htrows = ''.join(f'<tr><th scope="row">{n}</th><td>{sp}</td><td>{rg}</td><td>{ag}</td><td>{d}. Open on Dec. {", ".join(HTD[pk])}. {fh(str(pk)+"/", "Book", "holiday-trough", "amx-link")}</td></tr>' for n, pk, sp, rg, ag, d in HT)

xmas = f'''<section class="rtt-mp-sec amx amx-trips" id="christmas" aria-labelledby="pex-xmas-h"><h2 id="pex-xmas-h">Santa boards at the North Pole siding</h2>
<p>The Potomac Eagle&rsquo;s North Pole Express leaves Wappocomo Station and heads north up the South Branch, the opposite way from the eagle trips. The 2026 story is called Potomac Eagle Saves Christmas: about 75 minutes of storytelling and carols, milk and Mrs. Claus&rsquo; cookies, and a stop at the North Pole, where Santa climbs on and walks the aisle so every child gets a gift from him. Then the train rolls back to Romney, with no layover anywhere.</p>
<p>The ride is only half the evening. The railroad asks families to come about <b>two hours early</b> for the Christmas Event Barn: letters to Santa, coloring stations, photo spots and live animals, plus cocoa, snacks and s&rsquo;mores pits that cost extra and take <b>cash only</b>. The barn closes at 7 pm, so a 7 pm train means doing the barn first.</p>
<div class="pex-xgrid">{fig("btAmwJJiQvKEpgwyxGXd", 1200, 800, "Santa and Mrs. Claus waving from the end of a Potomac Eagle dining car decorated with garland and red ribbons", "Santa and Mrs. Claus in one of the dining cars.")}
<div><h3 class="amx-h3">Coach bench or dining-car table</h3>
<ul class="amx-dos" role="list"><li><b>Standard Coach, $77 adults and $67 children 2 to 16.</b> 1920s coaches with cushioned bench seats and windows that open, which is handy when Santa boards at the North Pole. Heat is limited, so bring a blanket.</li><li><b>First Class, $87 adults and $77 children.</b> Restored 1940s and 1950s dining cars with table and lounge seating, full climate control, and windows that stay shut.</li><li><b>Lap children 23 months and under ride free</b> in either class.</li><li><b>One reservation per party.</b> The railroad cannot seat separate bookings together, so buy every ticket for your group in one order.</li></ul>
<div class="amx-trip__act">{fh("368992/", "Standard Coach on FareHarbor", "npe-coach")}{fh("369003/", "First Class on FareHarbor", "npe-first", "amx-btn")}<a class="amx-link" href="{XPAGE}">Our North Pole Express ride page</a></div></div></div>
<h3 class="amx-h3">Every North Pole Express train still listed</h3>
<p>These are the departures left on the railroad&rsquo;s FareHarbor calendar after December 8. Each time opens that exact train in that class. &ldquo;Full&rdquo; means the other class still lists the train but this one no longer does.</p>
<ul class="pex-board" role="list">{rows}</ul>
<ul class="amx-dos" role="list"><li><b>No trains December 24 to 26.</b> The season picks up again on December 27 and ends December 30.</li><li><b>Tickets are nonrefundable.</b> Change at least a week ahead and the full amount becomes credit for another North Pole Express train this season; later changes cost a $10 service fee per ticket. Credit from regular season trips does not work on this train.</li><li><b>Weather:</b> if the railroad cancels for weather, it tries to move you to another North Pole Express run, or holds a credit until October 31 of next year.</li><li><b>No strollers on board.</b> Leave them in the car, and leave outside food and drinks there too.</li></ul>
<h3 class="amx-h3">Holiday Trough: lunch in the canyon with the eagles</h3>
<p>For grown-ups and older kids there is a slower Christmas trip. The Holiday Trough is the regular three-hour canyon run, about 35 miles round trip south through the Trough to Sycamore Bridge and back, dressed up with holiday music, decorated cars and a holiday menu: turkey or honey glazed ham with cranberry orange relish, crab cakes, cheese ravioli, apple stack cake. December is when adult bald eagles start tending their nests, and the railroad promises frosty winter light in the canyon. Check in at the ticket window from 10 to 11 am, board at 11, depart at 11:30, and you are back at 2:30 pm.</p>
<div class="amx-tbl"><table><caption class="rtt-sr">Holiday Trough adult fares by class, December 2026</caption><thead><tr><th scope="col">Class</th><th scope="col">2026 rate</th><th scope="col">Usual</th><th scope="col">Ages</th><th scope="col">What you get</th></tr></thead><tbody>{htrows}</tbody></table></div>
<p class="amx-note">Senior and child fares are offered too. Meal classes need an entree chosen when you book, and must be cancelled a week ahead for full credit.</p>
<ul class="amx-dos" role="list"><li><b>More Christmas trains nearby:</b> the <a href="/museums/western-maryland-scenic-railroad-cumberland">Western Maryland Scenic Railroad&rsquo;s Polar Express in Cumberland</a> and our <a href="/blog/christmas-train-ride-west-virginia">West Virginia Christmas train guide</a>. {alert("npe", "Email me when the 2027 North Pole Express opens")}</li></ul>
<p class="amx-note">North Pole Express times from the FareHarbor calendar and fares from the booking pages; Holiday Trough schedule, menu and fares from potomaceagle.com. Checked December 8, 2026.</p></section>'''

# ---------------- story ----------------
SVG = '''<figure class="amx-prof" id="pex-map" aria-labelledby="pex-map-c"><svg viewBox="0 0 440 230" role="img" aria-labelledby="pex-map-t pex-map-d"><title id="pex-map-t">Sketch of the South Branch Valley Railroad and the Potomac Eagle trips</title><desc id="pex-map-d">Not to scale. The 52.4-mile line runs from Green Spring in the north, where it meets the CSX main line, south past Wappocomo Station at Romney, through the six-mile Trough to Sycamore Bridge, then on through Moorefield to Petersburg. The North Pole Express and Green Spring Special head north from Wappocomo. The Trough Canyon, Sunset Trough and Holiday Trough trips go south to Sycamore Bridge and back. The All Day Petersburg trip runs the whole southern line.</desc>
<path d="M24 60 H420" stroke="#231c19" stroke-width="5"/><path d="M24 60 H420" stroke="#f8f4ee" stroke-width="1.5" stroke-dasharray="6 9"/>
<rect x="196" y="40" width="70" height="40" rx="6" fill="#1f3326" opacity=".14"/>
<circle cx="24" cy="60" r="8" fill="#231c19"/><circle cx="132" cy="60" r="10" fill="#8c1005"/><circle cx="262" cy="60" r="7" fill="#b8862a"/><circle cx="336" cy="60" r="7" fill="#231c19"/><circle cx="420" cy="60" r="8" fill="#231c19"/>
<g class="amx-svg-l"><text x="24" y="34" text-anchor="start">Green Spring</text><text x="132" y="94" text-anchor="middle">Wappocomo</text><text x="231" y="34" text-anchor="middle">the Trough</text><text x="262" y="94" text-anchor="start">Sycamore Br.</text><text x="336" y="34" text-anchor="middle">Moorefield</text><text x="420" y="94" text-anchor="end">Petersburg</text></g>
<g class="amx-svg-trip"><path d="M132 130 H24" stroke="#1f3326" stroke-width="9" stroke-linecap="round"/><path d="M132 154 H70" stroke="#8c1005" stroke-width="9" stroke-linecap="round"/><path d="M132 178 H262" stroke="#b8862a" stroke-width="9" stroke-linecap="round"/><path d="M132 202 H420" stroke="#231c19" stroke-width="9" stroke-linecap="round"/></g>
<g class="amx-svg-l"><text x="140" y="135" text-anchor="start">Green Spring Special</text><text x="140" y="159" text-anchor="start">North Pole Express</text><text x="270" y="183" text-anchor="start">Trough trips</text><text x="420" y="224" text-anchor="end">All Day Petersburg</text></g></svg>
<figcaption id="pex-map-c">North from Wappocomo toward Green Spring and the North Pole; south into the Trough for the eagles. Sketch, not to scale; the whole line is 52.4 miles.</figcaption></figure>'''

story = f'''<section class="rtt-mp-sec amx" id="story" aria-labelledby="pex-story-h"><h2 id="pex-story-h">A branch line the state would not let go</h2>
<p>The Potomac Eagle rides the South Branch Valley Railroad, a 52.4-mile line from Green Spring, where it meets the CSX main line between Cumberland and Martinsburg, south to Petersburg. It follows the South Branch of the Potomac River, which gives the railroad its name, through Hampshire, Hardy and Grant counties, and it has served Romney, Moorefield and Petersburg for well over 100 years.</p>
<p>Getting it built took three tries. In 1875 a group from Kanawha County chartered a West Virginia Railroad Company meant to cross the whole state and follow the South Branch toward Maryland; no locomotive ever turned a wheel for it. A Cumberland, Moorefield and Petersburg Railroad organized in February 1880 never laid its line either. Then a new company, the South Branch Railroad, finished the track from Green Spring to Romney on September 1, 1884. South of Romney nothing came until 1909, when William B. Cornwell, brother of soon-to-be Governor John J. Cornwell, started the Hampshire Southern; its first freight and passenger trains reached Moorefield in 1910. A year later the line went to the Moorefield and Virginia Railroad Company with a $700,000 mortgage, and in November 1913 it passed to the Baltimore and Ohio. Passenger service ended around 1928.</p>
<h3 class="amx-h3">Washed out in 1985, rebuilt for freight and riders</h3>
<p>The B&amp;O gave up on the line in the mid-1970s. Worried about the industry along it, the State of West Virginia took it over on October 11, 1978, and started rehabilitating the track, until the famous flood of 1985 knocked out four bridges, left 13 miles heavily damaged and 23 more moderately damaged, and in stretches of the Trough left rails and ties hanging in the air over a roadbed that had washed away. The West Virginia State Rail Authority, headquartered in Moorefield, rebuilt it and still owns and runs it, with state employees handling maintenance and freight.</p>
<p>Freight is the reason the line survived. Trains run five days a week, and the biggest customer is the Pilgrim&rsquo;s Pride feed mill in Moorefield, where 65-car unit trains of corn have to be moved in, unloaded and handed back to CSX within 48 hours. In Petersburg the railroad picks up lumber, lime and plastic pellets. A $4 million bond-financed upgrade was finished in 1994, and since 1998 crews have laid 25.6 track miles of heavy welded rail and replaced more than 46,000 crossties, enough to raise the limit to 286,000 pounds per car.</p>
{SVG}
<h3 class="amx-h3">A Romney business group, a state study and a few eagles</h3>
<p>The tourist train came from a West Virginia Public Service Commission study that said a scenic excursion could succeed on the line. In late 1989 the Romney Business and Professional Organization took that up, Delegate Jerry Mezzatesta pushed the project in Charleston, and after a few years the Potomac Eagle became the company to run it. In the fall of 1991 the Eagle Canon Passenger Car Company began running trains from a siding called Wappocomo Station, just north of Romney; the Hampshire Review&rsquo;s history dates the first departure to the spring of that year.</p>
<p>By coincidence, the same years brought a few bald eagles to the Trough, the narrow six-mile passage the tracks share with the river, and they stayed. They nest on the canyon walls and reuse the same nests year after year. Some trips see one eagle and some see several; the railroad will not guarantee a sighting, but calls it a pretty good bet that riders will see at least one.</p>
<h3 class="amx-h3">A door, a salvage yard and No. 722</h3>
<p>The railroad&rsquo;s first locomotive turned up by accident. David Corbitt, then president of the Potomac Eagle, and Charlie Sayre, a retired CSX engineer, were in a Youngstown, Ohio salvage yard hunting for a door for CSX 116, a locomotive the C&amp;O Historical Society was restoring, when Sayre spotted a 1952 F7. They struck a deal with its owners, LTE Rail Services, and Potomac Eagle employees helped with the repairs. The engine reached the CSX yard in Cumberland on August 30, 2002, was turned and moved to Green Spring the next day, and engineer Craig Yokum ran it into Wappocomo Station on September 1, 2002.</p>
<p>Electro-Motive built it in La Grange, Illinois, as Bessemer &amp; Lake Erie 722, part of the first wave of diesels that replaced steam. It spent about 25 years hauling coal, coke and iron ore between the Great Lakes and Pittsburgh, was then rigged for remote control work at the B&amp;LE dock in Conneaut, Ohio, and only a freak accident in August 2000 kept it from reaching 50 years with its first owner. It wore Potomac Eagle colors until 2010, when it was repainted in B&amp;O colors for the South Branch Valley Railroad&rsquo;s 100th anniversary event in Petersburg.</p>
{fig("E60QGh1ZR1qXMMG9ynGu", 1200, 631, "Potomac Eagle F7 locomotive No. 722 in green, gold and gray coming around a bend between leafy trees", "No. 722, built in 1952 for the Bessemer &amp; Lake Erie, in its B&amp;O colors.")}
<h3 class="amx-h3">Club cars that rode the Royal Gorge</h3>
<p>The dining classes ride in cars with long careers. Pullman-Standard built a series of four lunch counter and buffet lounge cars in 1950 on an order the Pere Marquette placed in 1946. By delivery the Chesapeake and Ohio controlled the Pere Marquette, kept only one, the Chessie Club No. 1903, and sold the Castle Gate, Royal Gorge and Eagle Canon to the Denver &amp; Rio Grande Western, where they ran on the Royal Gorge train until 1967. The Eagle Canon and Royal Gorge then lost their names working the Northeast Corridor for the Pennsylvania and Penn Central, and in 1971 the Chessie Club, Eagle Canon and Royal Gorge were reunited at Amtrak as Nos. 3360 to 3362, until Amtrak auctioned them at Beech Grove in 1976.</p>
<p>The Eagle Canon Passenger Car Company of Parkersburg bought No. 3361 in 1978, rebuilt it at Jackson, Ohio, and Parkersburg Steel, and in March 1983 sent the Eagle Canon out on the back of Chessie System train 204 for Maple Sugar Excursions from Pittsburgh. The Chessie Club joined it later. Between them the two cars have run behind steam engines such as N&amp;W 611, UP 844, NKP 765 and Milwaukee Road 261, to Kentucky Derbies and NASCAR races and on Amtrak into New York, with their own power plants and holding tanks so they can couple onto any standard-gauge train in North America.</p>
{fig("g0IFC59fQNyu7ano0O2O", 1200, 800, "The blue and yellow Chessie Club passenger car lettered Chesapeake and Ohio crossing a road at a signal with red lights", "The Chessie Club, one of the railroad&rsquo;s vintage club cars.")}
<ul class="amx-cal" role="list"><li><b>No. 722, 1952</b><span>EMD F7A, ex-Bessemer &amp; Lake Erie, in B&amp;O paint since 2010.</span></li><li><b>No. 8250, 1955</b><span>A Canadian-built diesel that started as Canadian Pacific 8516, delivered in November 2017 and back in service on June 29, 2018.</span></li><li><b>Eagle Canon and Chessie Club, 1950</b><span>Pullman-Standard lounge cars from the D&amp;RGW and C&amp;O.</span></li><li><b>Caboose C2507, 1940</b><span>The last of seven experimental B&amp;O wagon-top bay-window cabooses, rebuilt at Cumberland on an older underframe, in service for 40 more years, retired at Cowen in the early 1980s and part of the depot since 1996. Its sisters C2506 and C2504 survive at the B&amp;O Railroad Museum in Baltimore and at Davis and Elkins College.</span></li></ul>
<p class="amx-note">History adapted by the railroad from the Hampshire Review&rsquo;s Eagle Extra of August 2005, on potomaceagle.com/about, read December 8, 2026.</p></section>'''

VIDEO = re.search(r'<section class="rtt-mp-sec rtt-rv" aria-labelledby="video">[\s\S]*?</section>', OLD).group(0)
assert 'HowCIgu3m2o' in VIDEO
PHOTOS = re.search(r'<section class="rtt-mp-sec rtt-rv" aria-labelledby="photos">[\s\S]*?</section>(?=\s*<aside class="rtt-mp-unique)', OLD).group(0)
print('photos figures', PHOTOS.count('<figure'))
ONLY = re.search(r'<aside class="rtt-mp-unique rtt-rv" aria-labelledby="only-here">[\s\S]*?</aside>', OLD).group(0)
DM = re.search(r'<div class="rtt-mp-dm">[\s\S]*?</ol></div>', OLD).group(0)
assert 'No. 722' in DM and '8250' in DM

# ---------------- rides ----------------
def trip(n, unit, title, k, body, act):
    return f'<li class="amx-trip"><div class="amx-trip__n"><b>{n}</b><span>{unit}</span></div><div class="amx-trip__b"><h3>{title}</h3><p class="amx-trip__k">{k}</p><p>{body}</p><div class="amx-trip__act">{act}</div></div></li>'
rides = f'''<section class="rtt-mp-sec amx amx-trips" id="rides" aria-labelledby="pex-rides-h"><h2 id="pex-rides-h">Five ways down the South Branch</h2>
<p>Everything leaves from Wappocomo Station at 149 Eagle Drive, and every trip is narrated. Go south for the canyon and the eagles, north for farmland and rock cuts, or all the way to the end of the line.</p>
<ol class="amx-list" role="list">
{trip(3, "hours", "Trough Canyon", "The most popular trip; February into fall, usually 1 pm", "South through the Trough to Sycamore Bridge and back, about 35 miles with no layover. The river is on one side and the canyon walls rise on the other; watch the cliffs and treetops for adult eagles soaring off the riverbanks and young ones darting across the canyon. Winter trips are already on FareHarbor from Friday, February 12, 2027, in the season the railroad calls the best for watching eagles build nests. Adult fares started at $74 in 2026.", fh("368152/", "Trough Canyon, Standard Coach", "trough")+fh("368142/", "Premium Dining", "trough", "amx-link"))}
{trip(3, "hours at dusk", "Sunset Trough", "One Friday a month, May to September", "The same canyon run in the evening light: check in from 3:30 to 4:30 pm, depart at 5 and return around 8. In 2026 the dining classes ran $99 to $159 per adult at the America 250 rates.", fh("368351/", "Sunset Trough on FareHarbor", "sunset", "amx-link")+alert("sunset", "Email me when 2027 dates post"))}
{trip(90, "minutes", "Green Spring Special", "Spring to fall, 10 am", "North about 25 miles toward Green Spring through rolling farmland and rock formations along the river, looking for deer and cattle. The Observatory Car has open windows. Check in 8:30 to 9:30 am, depart at 10, back by 11:30. In 2026 adults paid $49 in Standard Coach, $54 in Standard Dining, $74 in Premium and $89 in Superior.", fh("368485/", "Green Spring Special on FareHarbor", "green-spring", "amx-link"))}
{trip(9, "hours", "All Day Petersburg", "Last Saturday of the month, April or May to November", "The whole southern line: about 76 miles round trip through the Trough and Moorefield to Petersburg, with a three-hour layover in town for the shops, restaurants and the South Side Depot. The railroad pairs it with a Canyon to Caverns layover event, a guided tour of Smoke Hole Caverns with a gravel path and several flights of stairs. Check in 8 to 9 am, depart 9:30. Fares started at $114 in 2026.", fh("368463/", "All Day Petersburg on FareHarbor", "petersburg", "amx-link")+fh("460775/", "Smoke Hole Caverns add-on", "petersburg", "amx-link"))}
{trip(1, "hour", "Holiday specials", "WV Birthday, Memorial Day, the Fourth, Labor Day", "Short one-hour trains for West Virginia Day and Memorial Day, the American Bald Eagle Special for the Fourth of July (both of those last two from Moorefield), and a Labor Day canyon trip. They post on FareHarbor ahead of each holiday.", alert("specials", "Alert me to holiday specials"))}
</ol>
{DM}
<h3 class="amx-h3">Field trips on the canyon train</h3>
<p>Teachers can book the three-hour Trough Canyon trip as an educational field trip for students of any age. Classes ride past farmland into the canyon, where bald eagles nest on the cliffs above the South Branch, and hear how railroads tied the valley&rsquo;s towns together, along with Appalachian stories from local historians and the canyon&rsquo;s ecology and wildlife. Field trips run on Fridays from May through September and daily from October; to request a date, email info@potomaceagle.com or call (304) 424-0736.</p>
<p class="amx-note">Trip details, check-in times and 2026 fares from the railroad&rsquo;s excursion pages; 2027 Trough dates from the FareHarbor calendar. Checked December 8, 2026.</p></section>'''

classes = f'''<section class="rtt-mp-sec amx" id="cars" aria-labelledby="pex-cars-h"><h2 id="pex-cars-h">Five classes, five kinds of seat</h2>
<p>On the Trough, Sunset and Petersburg trips you choose a class, and the class decides both the seat and the food. Every reservation is will-call with an assigned seat, and meal classes need your entree picked when you book.</p>
<ul class="amx-age" role="list"><li><b>Standard Coach</b><span>All ages. Cushioned bench seats with reversible backs so you can face either way, windows that open, limited heat, cash-only concessions.</span></li><li><b>Standard Dining</b><span>All ages. Table-and-chair seating in vintage cars with opening windows and a bagged lunch: a croissant sandwich for grown-ups, peanut butter and jelly for kids, with an apple, chips and a cookie.</span></li><li><b>Premium Dining</b><span>All ages. Booths for two or four in 1947 dining cars with climate control and a three-course meal.</span></li><li><b>Superior Dining</b><span>Ages 17 and up. Restored lounge cars with tables for two and four, climate control and a four-course meal.</span></li><li><b>Club Service</b><span>Ages 17 and up. The 1950s club cars with loveseats and a car attendant, five courses of heavy hors d&rsquo;oeuvres, and Chesapeake and Ohio china.</span></li></ul>
{fig("KwPsUuqJQbyR7uQjvHRt", 1200, 900, "Inside a vintage Potomac Eagle lounge car with striped armchairs, side tables with lamps and big windows", "A lounge car set up for Club Service.")}
<p>With children, the choice is Standard Coach, Standard Dining or Premium Dining; the two top classes are adults and teens 17 and up only.</p></section>'''

year = '''<section class="rtt-mp-sec amx amx-year" id="year" aria-labelledby="pex-year-h"><h2 id="pex-year-h">The Wappocomo year</h2>
<p>The railroad runs through the year, so the canyon looks different every season. This is how 2026 ran and what is already posted for 2027.</p>
<ul class="amx-cal" role="list"><li><b>Mid-February on</b><span>Winter Trough Canyon trips, Fridays to Sundays at 1 pm; the first 2027 date on FareHarbor is February 12</span></li><li><b>April to November</b><span>All Day Petersburg on the last Saturday of the month (the 2027 calendar shows Trough trips and the first Green Spring run in April)</span></li><li><b>May to September</b><span>Sunset Trough one Friday a month; school field trips on Fridays</span></li><li><b>Late May to early September</b><span>Memorial Day, West Virginia Day, Fourth of July and Labor Day specials</span></li><li><b>October</b><span>Fall foliage in the canyon; field trips daily</span></li><li><b>Mid-November to December 30</b><span>North Pole Express and the Holiday Trough</span></li></ul>
<form class="amx-alert" id="ticket-alerts" novalidate aria-labelledby="pex-alert-h"><h3 id="pex-alert-h">Get a note when Romney posts its next trains</h3><p>Pick the trips you care about. When the Potomac Eagle opens booking, we send one short email for each, so the Christmas seats and the Petersburg Saturdays do not slip past you.</p>
<fieldset><legend class="rtt-sr">Trips to hear about</legend><label><input type="checkbox" name="s" value="npe" checked><span>North Pole Express 2027</span></label><label><input type="checkbox" name="s" value="holiday"><span>Holiday Trough 2027</span></label><label><input type="checkbox" name="s" value="petersburg"><span>All Day Petersburg</span></label><label><input type="checkbox" name="s" value="sunset"><span>Sunset Trough</span></label><label><input type="checkbox" name="s" value="specials"><span>Holiday specials</span></label></fieldset>
<div class="amx-alert__row"><label class="rtt-sr" for="amx-email">Your email</label><input id="amx-email" type="email" autocomplete="email" inputmode="email" placeholder="you@example.com" required><button type="submit" class="amx-btn amx-btn--go"><span>Tell me when</span></button></div><p class="amx-alert__err" role="alert"></p><p class="amx-alert__fine">This comes from Rally Takes the Train, a family train guide; the railroad does not send it. You only hear about the trips you ticked, and one click unsubscribes.</p><p class="amx-alert__ok" hidden></p></form></section>'''

kids = '''<section class="rtt-mp-sec amx" id="kids" aria-labelledby="pex-kids-h"><h2 id="pex-kids-h">Which trip for which young rider</h2>
<ul class="amx-age" role="list"><li><b>Babies and toddlers</b><span>Lap children under 2 ride free on the North Pole Express. The 75-minute Christmas ride and the 90-minute Green Spring Special are the gentlest first trains; strollers stay off the holiday trains, so bring a carrier.</span></li><li><b>Ages 3 to 6</b><span>North Pole Express in Standard Coach, where the windows open when Santa boards, with the Event Barn before the ride. In warm months, the Green Spring Special.</span></li><li><b>Ages 7 to 12</b><span>The three-hour Trough Canyon trip as an eagle hunt: scan the cliffs and treetops while the narrator tells the valley&rsquo;s story. Premium Dining makes it a sit-down lunch.</span></li><li><b>Teens and grown-ups</b><span>Club Service and Superior Dining open at 17. The nine-hour Petersburg day suits older kids who like a long ride and a town to explore.</span></li></ul>
<p>If anyone in your family has accessibility needs, talk them over with a reservation agent when you book, or add a note to your online reservation so the crew can plan ahead. Pets are not allowed on board. Before the trip, open the kids&rsquo; version of this page (For kids, at the top) for engine cards, a time machine, a quiz and a scavenger hunt, and print Kelsey&rsquo;s Potomac Eagle coloring book from the button near the top.</p></section>'''

MAP = 'https://www.google.com/maps/search/?api=1&amp;query=Potomac%20Eagle%20Scenic%20Railroad%2C%20149%20Eagle%20Drive%2C%20Romney%2C%20WV%2026757'
before = f'''<section class="rtt-mp-sec amx" id="before" aria-labelledby="pex-before-h"><h2 id="pex-before-h">Check-in at the blue caboose</h2>
<div class="amx-depots"><div><h3>Wappocomo Station</h3><p>149 Eagle Drive, Romney, WV 26757, in Hampshire County, at a siding just north of town. Put the Eagle Drive address in your GPS. There is parking, including room for tour buses.</p>{ext(MAP, "Directions")}</div><div><h3>Tickets and questions</h3><p>(304) 424-0736 or info@potomaceagle.com; groups write to groupsales@potomaceagle.com. Online sales close at a cut-off before each train; after that, call, or buy at the station on the day if seats are left.</p><a class="amx-link" href="{FHB}{FHQ}"{SP}>All trips on FareHarbor{NT}</a></div></div>
<ul class="amx-dos" role="list"><li><b>Every ticket is will-call.</b> The ticket office in the blue caboose opens one hour before departure, boarding starts 30 minutes before, and the railroad suggests arriving 30 to 60 minutes early (two hours for the North Pole Express).</li><li><b>No outside food or drinks</b> on the train. If you need a small cooler for medicine such as insulin, tell the reservation office before departure. Concessions are cash only.</li><li><b>No pets.</b> Service animals as defined by the ADA are welcome; emotional support animals are not.</li><li><b>Seats are assigned.</b> To sit with a separate reservation, leave a comment or call.</li><li><b>Cancelling a regular trip:</b> tell the railroad by 5 pm the day before. Meal classes must cancel more than a week out for full in-house credit; tickets are not refunded in cash.</li><li><b>Groups of 20 or more</b> get lower fares on most trips when they book ahead, arrive an hour early, and the bus driver rides free with parking.</li><li><b>Dress for the cars.</b> Coaches and Standard Dining have opening windows and limited heat; the meal-class cars are climate controlled.</li></ul></section>'''

people = '''<section class="rtt-mp-sec amx" id="people" aria-labelledby="pex-people-h"><h2 id="pex-people-h">Crews, engineers and a valley that backed the idea</h2>
<p>The Potomac Eagle grew from a local business group&rsquo;s idea, and its people have kept it going with their hands, from the employees who helped repair No. 722 in an Ohio yard to the engineers who bring trains into Wappocomo Station. The State Rail Authority keeps up the railroad itself and runs the freight. The state saw what that was worth when it kept the line in 1978 and rebuilt it after 1985: the Hampshire Review counted about 2,600 jobs that relied on rail service in the region, and more than 1,900 new poultry jobs that came after. Riders help by booking a trip, choosing a dining class, or bringing a group of 20 or more.</p></section>'''

# ---------------- nearby ----------------
def mi(a, b):
    R = 3958.8; la1, lo1 = map(math.radians, a); la2, lo2 = map(math.radians, b)
    return 2 * R * math.asin(math.sqrt(math.sin((la2 - la1) / 2) ** 2 + math.cos(la1) * math.cos(la2) * math.sin((lo2 - lo1) / 2) ** 2))
HOME = (39.3445, -78.7558)
DIST = {'Cumberland': (39.6529, -78.7625), 'Frostburg': (39.6582, -78.9280), 'Martinsburg': (39.4562, -77.9639), 'Frederick': (39.4143, -77.4105), 'Hagerstown': (39.6418, -77.7200), 'Brunswick': (39.3143, -77.6278)}
D = {k: round(mi(HOME, v)) for k, v in DIST.items()}; print('dist', D)
near = re.search(r'<section class="rtt-mp-sec rtt-rv" aria-labelledby="nearby">[\s\S]*?</section>', OLD).group(0)
assert near.startswith('<section class="rtt-mp-sec rtt-rv" aria-labelledby="nearby">') and near.endswith('</section>')
for a, b in [('About 20 miles away in Cumberland, the', f'About {D["Cumberland"]} miles north in Cumberland, Maryland, the'),
             ('pairs well with a Potomac Eagle weekend, and the <a href="/museums/frostburg-depot-maryland">Frostburg Depot</a> is a similar distance.', f'pairs well with a Potomac Eagle weekend, and its <a href="/museums/frostburg-depot-maryland">Frostburg Depot</a> at the far end of that line is about {D["Frostburg"]} miles away.'),
             ('Cumberland, MD &middot; about 20 mi', f'Cumberland, MD &middot; about {D["Cumberland"]} mi'), ('Frostburg, MD &middot; about 20 mi', f'Frostburg, MD &middot; about {D["Frostburg"]} mi'),
             ('Frederick area, MD &middot; about 54 mi', f'Frederick area, MD &middot; about {D["Frederick"]} mi'), ('Hagerstown, MD &middot; about 58 mi', f'Hagerstown, MD &middot; about {D["Hagerstown"]} mi'),
             ('Brunswick, MD &middot; about 60 mi', f'Brunswick, MD &middot; about {D["Brunswick"]} mi')]:
    assert near.count(a) == 1, a; near = near.replace(a, b)

share = '<aside class="amx amx-share" aria-labelledby="pex-share-h" data-ke-skip><img src="' + FS + 'IjS9pxGhTGOmazmA4L3Z" alt="" width="1200" height="674" loading="lazy" decoding="async"><div><h2 id="pex-share-h">Planning Romney with the grandparents?</h2><p>Pass along the North Pole Express times, the class prices and the check-in rules so the whole car arrives on time.</p><div class="amx-share__b"><button type="button" class="amx-btn amx-btn--go" data-amx-share="native" hidden>Share</button><button type="button" class="amx-btn" data-amx-share="copy">Copy link</button>' + ''.join(f'<a class="amx-chip" data-amx-share="{k}" data-ke-skip data-no-rbo{" target=\"_blank\" rel=\"noopener\"" if k not in ("sms", "email") else ""} href="#">{l}</a>' for k, l in [("sms", "Text"), ("whatsapp", "WhatsApp"), ("facebook", "Facebook"), ("pinterest", "Pinterest"), ("email", "Email"), ("x", "X"), ("threads", "Threads"), ("bluesky", "Bluesky"), ("reddit", "Reddit")]) + '</div></div></aside>'

MORE = OLD[OLD.find('<div class="rtt-route-more">'):OLD.find('<details class="rtt-post__box rtt-mu-src">')]
assert 'rtt-mp-claim' in MORE and 'amazon' not in MORE.lower() and 'coloring-pages' not in MORE

src = '<details class="rtt-post__box rtt-mu-src"><summary class="rtt-post__box-k">Sources</summary><ul>' + ''.join(f'<li><a href="{h}" target="_blank" rel="noopener">{t}{NT}</a></li>' for h, t in [
    ("https://potomaceagle.com/", "Potomac Eagle Scenic Railroad official website"),
    ("https://potomaceagle.com/excursions/", "All excursions and ticket policies"),
    ("https://potomaceagle.com/excursions/north-pole-express/", "North Pole Express"),
    ("https://potomaceagle.com/excursions/holiday-trough/", "Holiday Trough"),
    ("https://potomaceagle.com/about/", "Potomac Eagle history, No. 722, club cars and caboose"),
    ("https://www.facebook.com/potomaceagle", "Potomac Eagle Scenic Railroad on Facebook"),
    ("https://www.instagram.com/potomaceagle", "Potomac Eagle Scenic Railroad on Instagram"),
    ("https://www.youtube.com/channel/UCPYlr8vF3B3HySiSiu025_w", "Potomac Eagle Scenic Railroad on YouTube"),
    ("https://www.tiktok.com/@potomaceagle", "Potomac Eagle Scenic Railroad on TikTok"),
    ("https://x.com/PotomacEagle", "Potomac Eagle Scenic Railroad on X"),
    ("https://tripadvisor.com/Attraction_Review-g59487-d677438", "Potomac Eagle Scenic Railroad on Tripadvisor")]) \
    + f'<li><a href="{FHB}{FHQ}"{SP}>Potomac Eagle trips on FareHarbor{NT}</a></li></ul><p>Trips, fares, check-in times and policies come from the railroad&rsquo;s own pages and its FareHarbor listings; history from the railroad&rsquo;s About page, adapted from the Hampshire Review, and Wikipedia. Checked December 8, 2026.</p></details>'

FAQ = [
("Does the Potomac Eagle have a Christmas train?", "Yes. The North Pole Express runs on select dates through December 30, 2026: a 75-minute ride north from Wappocomo Station with storytelling, carols, milk and Mrs. Claus' cookies, and a North Pole stop where Santa boards and every child gets a gift. On December 8 FareHarbor still listed seats on trains from December 11 to 30. There are no trains December 24 to 26."),
("How much are North Pole Express tickets?", "Standard Coach is $77 for adults 17 and up and $67 for children 2 to 16. First Class, in climate-controlled 1940s and 1950s dining cars, is $87 and $77. Children 23 months and under ride free on a lap. Event Barn cocoa, snacks and s'mores cost extra and are cash only."),
("Is the Potomac Eagle North Pole Express the same as the Polar Express?", "No. The Potomac Eagle runs its own North Pole Express, with a 2026 story called Potomac Eagle Saves Christmas. It is not the licensed Polar Express. The nearest Polar Express runs from Cumberland, Maryland, on the Western Maryland Scenic Railroad."),
("What time does the North Pole Express leave?", "Trains run at 1, 3, 5 and 7 pm on the busiest days, 3, 5 and 7 pm on weekdays from December 14 to 17, and 3 and 5 pm from December 27 to 30. Arrive about two hours early for the Event Barn, which closes at 7 pm; boarding starts 30 minutes before departure."),
("What is the Holiday Trough?", "A three-hour holiday dining trip south through the Trough to Sycamore Bridge and back, about 35 miles, with holiday music, decorated cars and a holiday menu. In December 2026 it runs on the 11th, 18th, 28th and 31st. Check in from 10 to 11 am, depart 11:30, return 2:30. Adult fares run from $89 in Standard Dining to $149 in Superior Dining."),
("How much are Potomac Eagle tickets?", "It depends on the trip and class. In 2026 adult fares started at $49 for the Green Spring Special, $74 for Trough Canyon, $89 for the Holiday Trough and $114 for All Day Petersburg, with the North Pole Express at $77 for adults and $67 for children in coach. Senior and child fares are offered on the regular trips. Check potomaceagle.com for current fares."),
("What is the Potomac Eagle schedule?", "The railroad runs year round on set dates. Trough Canyon trips start again on February 12, 2027, Fridays to Sundays at 1 pm. All Day Petersburg runs the last Saturday of the month from spring to November, Sunset Trough one Friday a month from May to September, and the North Pole Express and Holiday Trough from mid-November through December. Schedules can change."),
("What route does the Potomac Eagle take?", "Trains start at Wappocomo Station just north of Romney. The Trough trips go south through the six-mile Trough to Sycamore Bridge and back, the Green Spring Special and North Pole Express head north toward Green Spring, and the all-day trip runs south through Moorefield to Petersburg. The South Branch Valley Railroad is 52.4 miles from Petersburg to Green Spring."),
("Will I see bald eagles on the Potomac Eagle?", "Very likely, though not guaranteed. Bald eagles nest on the walls of the Trough and reuse their nests year after year. The railroad calls it a pretty good bet you will see at least one, and some trips see several. Winter is nest-building season, and juveniles dart across the canyon later in the year."),
("What food is served on the Potomac Eagle?", "It depends on your class. Coach riders can buy from cash-only concessions, Standard Dining includes a bagged lunch, Premium Dining serves three courses, Superior Dining four, and Club Service five courses of heavy hors d'oeuvres. Outside food and drinks are not allowed, except a small medical cooler cleared with the reservation office."),
("How long is the Trough Canyon ride?", "About three hours round trip, roughly 35 miles south through the Trough to Sycamore Bridge and back, with no layover. It is the railroad's most popular trip and the best one for eagle watching. The 90-minute Green Spring Special is the shorter choice for small children."),
("Can I bring my dog on the Potomac Eagle?", "No. Pets are not allowed on any excursion. Service animals as defined by the Americans with Disabilities Act are allowed; emotional support animals are not. Call (304) 424-0736 with questions before you book."),
("Is the Potomac Eagle good for young kids?", "Yes, with the right trip. Coach, Standard Dining and Premium Dining are open to all ages, and the 75-minute North Pole Express and 90-minute Green Spring Special are easiest for toddlers. Club Service and Superior Dining are for ages 17 and up."),
("Is the Potomac Eagle accessible?", "The railroad plans ahead for riders with accessibility needs. Discuss them with a reservation agent when you book, or add notes to your online reservation so the crew can prepare. Call (304) 424-0736 or email info@potomaceagle.com before your trip."),
("What is the refund policy?", "Tickets are not refunded in cash; the railroad holds an in-house credit instead. Change a regular trip by 5 pm the day before, and meal classes more than a week ahead, for full credit. North Pole Express changes a week or more ahead keep full credit for the same season; later changes cost $10 per ticket."),
("What happens if the weather is bad?", "Trips run on schedule. For the North Pole Express, if the railroad cancels for weather it tries to move you to another run, or holds a credit until October 31 of the following year. Coaches have limited heat and opening windows, so dress in layers; the dining and club cars are climate controlled."),
("Are there Potomac Eagle discount codes or deals?", "The railroad does not post promo codes on its site. In 2026 it sold many trips at America 250 celebration rates, and groups of 20 or more get reduced fares on most trips when they book ahead. Tickets bought through Groupon or Travelzoo pay a rescheduling fee for any date change."),
("Does the Potomac Eagle offer group trips and field trips?", "Yes. Groups of 20 or more get discounted fares, should arrive an hour early, and tour buses get parking and a free seat for the driver; email groupsales@potomaceagle.com. School field trips ride the Trough Canyon trip on Fridays from May through September and daily from October; email info@potomaceagle.com or call (304) 424-0736."),
("What locomotives does the Potomac Eagle use?", "F7A No. 722, built in 1952 for the Bessemer & Lake Erie and found in a Youngstown, Ohio salvage yard in 2002, now in B&O colors; and Canadian Pacific No. 8250, built in 1955 as CP 8516, which returned to service on June 29, 2018. The dining classes ride in 1950 Pullman-Standard club cars, and the depot keeps B&O caboose C2507 of 1940."),
("When did the Potomac Eagle start?", "In 1991, when the Eagle Canon Passenger Car Company began running trains from Wappocomo Station north of Romney. The idea came from a state Public Service Commission study and was championed from late 1989 by the Romney Business and Professional Organization. The rail line itself reached Romney on September 1, 1884."),
("Can I plan a day trip around the Potomac Eagle?", "Yes. A Trough Canyon trip at 1 pm leaves the morning for Romney, and the All Day Petersburg trip is a full day with a three-hour layover and an optional Smoke Hole Caverns tour. In December, pair the North Pole Express with the Event Barn and arrive two hours early. Cumberland's Western Maryland Scenic Railroad is about 21 miles north for a second day."),
("What train attractions are near the Potomac Eagle?", "The Western Maryland Scenic Railroad in Cumberland is about 21 miles north and its Frostburg Depot about 24 miles. The B&O Railroad Roundhouse in Martinsburg is about 43 miles east, and the Hagerstown Roundhouse Museum about 59 miles. Distances are straight-line from Romney."),
]
esc = lambda s: s.replace('&', '&amp;').replace("'", '&#x27;')
faq = f'<h2 id="faq">Potomac Eagle Scenic Railroad: <em>{len(FAQ)} questions riders ask</em></h2><div class="rtt-post__faq">' + ''.join(f'<details id="faq-{i+1}"><summary>{esc(q)}</summary><p>{esc(a)}</p></details>' for i, (q, a) in enumerate(FAQ)) + '</div>'
ki = OLD.find('<div class="rtt-post rtt-mu-page rtt-mp rtt-mp-adult">')
KIDCTA = re.search(r'<div class="rtt-mp-kidcta">[\s\S]*?</div>', OLD[ki:]).group(0)
toc = '<nav class="rtt-post__toc" aria-label="On this page"><p>On this page</p><ol>' + ''.join(f'<li><a href="#{a}">{b}</a></li>' for a, b in [("christmas", "North Pole Express and Holiday Trough"), ("story", "The South Branch line"), ("video", "Video"), ("photos", "Photos"), ("only-here", "Only here"), ("rides", "Five trips"), ("cars", "Classes of service"), ("year", "The year and alerts"), ("kids", "Which trip for which kid"), ("before", "Before you go"), ("people", "People"), ("nearby", "Nearby"), ("faq", f"{len(FAQ)} questions")]) + '</ol></nav>'

# ---------------- JSON-LD ----------------
ld = json.loads(re.search(r'<script type="application/ld\+json">([\s\S]*?)</script>', OLD).group(1))
evids = [n['@id'] for n in ld['@graph'] if n.get('@type') == 'Event']
assert len(evids) == 14
ld['@graph'] = [n for n in ld['@graph'] if n.get('@type') != 'Event']
def scrub(o):
    if isinstance(o, dict): return {k: scrub(v) for k, v in o.items() if not (isinstance(v, dict) and v.get('@id') in evids)}
    if isinstance(o, list): return [scrub(x) for x in o if not (isinstance(x, dict) and x.get('@id') in evids)]
    return o
ld = scrub(ld)
assert not any(e in json.dumps(ld) for e in evids)
PLACE = {"@type": "Place", "name": "Wappocomo Station, Potomac Eagle Scenic Railroad", "address": {"@type": "PostalAddress", "streetAddress": "149 Eagle Drive", "addressLocality": "Romney", "addressRegion": "WV", "postalCode": "26757", "addressCountry": "US"}}
def off(name, price, url, avail="https://schema.org/InStock"):
    return {"@type": "Offer", "name": name, "price": price, "priceCurrency": "USD", "availability": avail, "url": url}
FU = 'https://fareharbor.com/embeds/book/potomaceagle/items/'
trips = [
 {"@type": "TouristTrip", "@id": U + "#trip-north-pole-express", "name": "North Pole Express, Potomac Eagle Scenic Railroad", "description": "75-minute holiday train north from Wappocomo Station with storytelling, carols, milk and cookies; Santa boards at the North Pole and every child gets a gift. Select dates through December 30, 2026, between 1 and 7 pm.", "touristType": ["Families", "Children"], "itinerary": PLACE, "provider": {"@id": U + "#operator"},
  "offers": [off("Standard Coach adult (17+)", "77", FU + "368992/"), off("Standard Coach child (2 to 16)", "67", FU + "368992/"), off("First Class adult (17+)", "87", FU + "369003/"), off("First Class child (2 to 16)", "77", FU + "369003/"), off("Lap child (23 months and under)", "0", FU + "368992/")]},
 {"@type": "TouristTrip", "@id": U + "#trip-holiday-trough", "name": "Holiday Trough dining train", "description": "Three-hour holiday dining trip south through Trough Canyon to Sycamore Bridge and back, about 35 miles, with holiday music and menu. December 11, 18, 28 and 31, 2026, departing 11:30 am.", "touristType": ["Adults", "Families"], "itinerary": PLACE, "provider": {"@id": U + "#operator"},
  "offers": [off("Superior Dining adult (17+)", "149", FU + "373764/"), off("Club Service adult (17+)", "144", FU + "448601/"), off("Premium Dining adult", "114", FU + "373770/"), off("Standard Dining adult", "89", FU + "749120/")]},
 {"@type": "TouristTrip", "@id": U + "#trip-trough-canyon", "name": "Trough Canyon eagle trip", "description": "Narrated three-hour round trip, about 35 miles, south through the Trough to Sycamore Bridge, where bald eagles nest. 2027 trips from February 12.", "touristType": ["Families", "Birdwatchers"], "itinerary": PLACE, "provider": {"@id": U + "#operator"}, "offers": [off("Standard Coach adult, 2026 from", "74", FU + "368152/")]},
 {"@type": "TouristTrip", "@id": U + "#trip-green-spring", "name": "Green Spring Special", "description": "90-minute narrated trip north toward Green Spring through farmland and rock formations along the South Branch.", "touristType": ["Families"], "itinerary": PLACE, "provider": {"@id": U + "#operator"}, "offers": [off("Standard Coach adult, 2026", "49", FU + "368485/"), off("Superior Dining adult, 2026", "89", FU + "368470/")]},
 {"@type": "TouristTrip", "@id": U + "#trip-petersburg", "name": "All Day Trip to Petersburg", "description": "Nine-hour, 76-mile round trip through the Trough and Moorefield to Petersburg with a three-hour layover, last Saturday of the month from spring to November.", "touristType": ["Adults", "Railfans"], "itinerary": PLACE, "provider": {"@id": U + "#operator"}, "offers": [off("Adult, 2026 from", "114", FU + "368463/")]},
 {"@type": "TouristTrip", "@id": U + "#trip-sunset-trough", "name": "Sunset Trough", "description": "Three-hour evening canyon trip, one Friday a month from May to September, departing 5 pm.", "touristType": ["Adults", "Families"], "itinerary": PLACE, "provider": {"@id": U + "#operator"}, "offers": [off("Standard Dining adult, 2026", "99", FU + "368351/")]},
]
hit = set()
for n in ld['@graph']:
    t = n.get('@type'); ts = t if isinstance(t, list) else [t]
    if 'Museum' in ts:
        hit.add('museum')
        n['telephone'] = "+1-304-424-0736"; n['email'] = "info@potomaceagle.com"; n['priceRange'] = "$49 to $149"; n['currenciesAccepted'] = "USD"; n['paymentAccepted'] = "Credit card online; cash for concessions"
        n['additionalProperty'] = [{"@type": "PropertyValue", "name": "North Pole Express 2026", "value": "Standard Coach $77 adults 17+, $67 children 2 to 16; First Class $87 and $77; lap children under 2 free"},
                                   {"@type": "PropertyValue", "name": "Holiday Trough 2026 (adult)", "value": "Standard Dining $89, Premium Dining $114, Club Service $144, Superior Dining $149"},
                                   {"@type": "PropertyValue", "name": "Regular trips 2026 (adult, from)", "value": "Green Spring Special $49, Trough Canyon $74, All Day Petersburg $114"},
                                   {"@type": "PropertyValue", "name": "Ticket office", "value": "Blue caboose at Wappocomo Station, opens one hour before each departure; scheduled departures only"},
                                   {"@type": "PropertyValue", "name": "Pets", "value": "Not allowed; ADA service animals allowed"}]
        n['makesOffer'] = [{"@type": "Offer", "itemOffered": {"@id": x["@id"]}} for x in trips]
    if 'WebPage' in ts: n['dateModified'] = '2026-12-08'; n['lastReviewed'] = '2026-12-08'
    if 'BlogPosting' in ts: n['dateModified'] = '2026-12-08'
    if 'FAQPage' in ts: hit.add('faq'); n['mainEntity'] = [{"@type": "Question", "@id": f"{U}#faq-{i+1}", "url": f"{U}#faq-{i+1}", "name": q, "answerCount": 1, "acceptedAnswer": {"@type": "Answer", "url": f"{U}#faq-{i+1}", "text": a}} for i, (q, a) in enumerate(FAQ)]
print('ld hit', hit); assert hit == {'museum', 'faq'}
assert any(n.get('@id', '').endswith('#operator') for n in ld['@graph'])
ld['@graph'] += trips
assert not any(n.get('@type') == 'Event' for n in ld['@graph'])
m = re.search(r'<script type="application/ld\+json">[\s\S]*?</script>', OLD)
LD = '<script type="application/ld+json">' + json.dumps(ld, ensure_ascii=False).replace('</', '<\\/') + '</script>'
XL = OLD[m.end():]

# ---------------- JS, CSS ----------------
NAMES = {"npe": "North Pole Express 2027", "holiday": "Holiday Trough 2027", "petersburg": "All Day Petersburg", "sunset": "Sunset Trough", "specials": "Holiday specials"}
JS = open(W + 'hrx.js').read()
JS = re.sub(r'NAMES=\{[^}]*\}', 'NAMES=' + json.dumps(NAMES, ensure_ascii=False), JS, count=1)
for a, b in [('window.__hrx', 'window.__pex'), ('https://www.rallytakesthetrain.com/museums/hawaiian-railway-society-ewa-beach', U),
             ("Hawaiian Railway Society, Ewa Beach: the Holiday Express and Oahu's historic train ride", "Potomac Eagle Scenic Railroad, Romney: North Pole Express, eagle trips and prices"),
             ('"hawaiian-railway-society"', '"potomac-eagle"'), ('"amx-hrs-ewa-1"', '"amx-pesr-romney-1"'), ('"hi-ewa"', '"wv-romney"'),
             ('"Hawaiian Railway Society"', '"Potomac Eagle Scenic Railroad"'), ('"Ewa Beach"', '"Romney"'), ('"Hawaii"', '"West Virginia"'), ("Oahu's only historic train ride, the Holiday Express and the December daytime trains, all in one Ewa Beach guide: ", "North Pole Express times, Trough eagle trips and fares for the Potomac Eagle in Romney: ")]:
    assert a in JS, a
    JS = JS.replace(a, b)
assert 'awaii' not in JS and 'Ewa' not in JS
P = '.rtt-post.rtt-post.amx-page '
XCSS = ('<style id="pex-css">' + P + '.pex-xgrid{display:grid;grid-template-columns:minmax(0,6fr) minmax(0,6fr);gap:22px;align-items:start;margin:18px 0}' + P + '.pex-xgrid .amx-ph{margin:0}' + P + '.pex-xgrid img{aspect-ratio:3/2;object-fit:cover;width:100%;height:auto}'
        + P + '.pex-board{list-style:none;margin:12px 0 16px;padding:0;display:grid;gap:8px}' + P + '.pex-board>li{margin:0!important;padding:10px 12px!important;border-radius:10px;background:#f8f4ee;border:1px solid #e6dccf;display:grid;grid-template-columns:120px minmax(0,1fr) minmax(0,1fr);gap:10px;align-items:center}'
        + P + '.pex-board>li::before{content:none!important}' + P + '.pex-board b{font-size:15px;color:#231c19}' + P + '.pex-c{display:flex;flex-wrap:wrap;gap:6px;align-items:center}' + P + '.pex-c i{font-style:normal;font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:.06em;color:#6b5f55;margin-right:2px;min-width:40px}'
        + P + '.amx-chip.pex-full{opacity:.55;text-decoration:line-through;cursor:default;background:#e9e2d8!important;color:#6b5f55!important;border-color:#e9e2d8!important}'
        + P + 'figure.amx-ph figcaption span{display:block;font-size:12px}' + P + 'button.amx-link{border:0!important;background:none!important;padding:0!important;cursor:pointer}'
        + P + '.amx-tbl{position:relative}' + P + '#rides .amx-trip__n span{font-size:12px;max-width:110px;line-height:1.2}'
        + '@media(max-width:760px){' + P + '.pex-xgrid{grid-template-columns:1fr}' + P + '.pex-board>li{grid-template-columns:1fr}}</style>')
font = '<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@62..100,600..800&amp;display=swap">'
NEW = (top + '<div class="rtt-post rtt-mu-page rtt-mp rtt-mp-adult amx-page">\n' + toc + KIDCTA + '\n' + xmas + story + VIDEO + PHOTOS + ONLY + rides + classes + year + kids + before + people + near + share + MORE + src + faq
       + '\n<nav class="rtt-route-crumb" aria-label="Back"><a href="/museums/train-museums-west-virginia"><span aria-hidden="true">&larr;</span> All train museums in West Virginia</a></nav>\n</div>\n' + LD + XL + font + CSS + XCSS + '<script>' + JS + '</script>')
open(W + 'body.html', 'w').write(NEW)
vis = re.sub(r'<(script|style)\b[\s\S]*?</\1>', '', NEW)
txt = H.unescape(re.sub(r'<[^>]+>', ' ', vis))
print('words', len(txt.split()), 'bytes', len(NEW))
mine = H.unescape(re.sub(r'<[^>]+>', ' ', xmas + story + rides + classes + year + kids + before + people + near + share + src + faq))
print('bad mine', [w for w in ['—', '–', '!', 'magical', 'Magical', ' - '] if w in mine])
body_vis = NEW.split('<script type="application/ld+json">')[0]
print('banned', [k for k in ['rtt-s1', 'rtt-mp-rally', 'amazon.com', 'barnesandnoble', 'I ride a train in my book', 'Bring Rally', '/coloring-pages', 'look-inside', 'Rally_Takes_The_Train.jpg'] if k in body_vis])
fhl = re.findall(r'<a [^>]*href="https://fareharbor.com[^"]*"[^>]*>', NEW)
print('fh links', len(fhl), 'bad', [x for x in fhl if 'asn=fhdn' not in x or 'sponsored' not in x or 'data-no-rbo' not in x or '_blank' not in x][:3])
