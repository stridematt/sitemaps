# Northern Central Railway of York: Dec 8 repair, converted to the A&M (amx) design per Matt 3:38 pm.
# Keeps the live top (crumb, toggle, Rally's Train Explorer, Museum Verified, passport, coloring book), the researched
# Dec 8 content and booking links, and adds back what the upgrade dropped (video, photo gallery, founders and Civil War
# history, 2026 Christmas lineup, groups, contact and socials, Bring Rally along, claim box, look inside the book, FAQs).
import re, json, html as H
W = '/home/claude/museum-work/northern-central-railway-of-york-new-freedom-pennsylvania/'
SLUG = 'northern-central-railway-of-york-new-freedom-pennsylvania'
exec(open(W + 'pieces.py').read())
o = open(W + 'orig.html').read()
am = open(W + 'am.html').read()

A0 = '<div class="rtt-post rtt-mu-page rtt-mp rtt-mp-adult ncx-page">'
top = o[:o.find(A0)]
nearby = open(W + 'nearby.html').read().replace('class="rtt-mp-sec rtt-rv ncx"', 'class="rtt-mp-sec rtt-rv"')
lm = re.search(r'<script type="application/ld\+json">(.*?)</script>', o, re.S)
graph = json.loads(lm.group(1))

FH = 'https://fareharbor.com/embeds/book/northerncentralrailway/items/{}/?asn=fhdn&amp;asn-ref=rallytakesthetrain-usd&amp;ref=rallytakesthetrain-usd&amp;full-items=yes&amp;flow=no'
FHALL = 'https://fareharbor.com/embeds/book/northerncentralrailway/items/?asn=fhdn&amp;asn-ref=rallytakesthetrain-usd&amp;ref=rallytakesthetrain-usd&amp;full-items=yes&amp;flow=no'
SR = '<span class="rtt-sr"> (opens in a new tab)</span>'
def bk(pk, label, k, main=True):
    cls = 'amx-btn amx-btn--go' if main else 'amx-link'
    return f'<a class="{cls}" href="{FH.format(pk)}" target="_blank" rel="noopener sponsored" data-ke-skip data-no-rbo data-amx-book="{k}">{label}{SR}</a>'
al = lambda k, label: f'<button type="button" class="amx-btn" data-amx-alert="{k}">{label}</button>'
ext = lambda href, label: f'<a class="amx-link" href="{href}" target="_blank" rel="noopener">{label}{SR}</a>'
XP = '/christmas-train-rides/pennsylvania/santa-express-new-freedom'

toc = [('santa', 'Santa Express departures'), ('story', 'Lincoln&rsquo;s railroad, then and now'), ('see', 'Watch, look, don&rsquo;t miss'),
       ('trips', 'Four ways to ride'), ('engines', 'Steam or diesel'), ('cars', 'Pick your car'), ('trail', 'The rail trail'),
       ('year', 'The NCR year and ticket alerts'), ('kids', 'Which trip for which kid'), ('before', 'Know before you go'),
       ('nearby', 'Nearby'), ('rally', 'A train book for the drive'), ('faq', 'Questions riders ask')]
tochtml = '<nav class="rtt-post__toc" aria-label="On this page"><p>On this page</p><ol>' + ''.join(f'<li><a href="#{a}">{b}</a></li>' for a, b in toc) + '</ol></nav>'

# 1. Christmas first
rows = [('Fri', 'December 11', ['6:00 pm'], 'Diesel'), ('Sat', 'December 12', ['10:00 am', '11:30 am', '1:00', '2:30', '4:00', '5:30'], 'No. 17'),
        ('Sun', 'December 13', ['10:00 am', '11:30 am', '1:00', '2:30', '4:00', '5:30'], 'No. 17'), ('Fri', 'December 18', ['6:00 pm'], 'Diesel'),
        ('Sat', 'December 19', ['10:00 am', '11:30 am', '1:00', '2:30', '4:00', '5:30'], 'No. 17'), ('Sun', 'December 20', ['10:00 am', '11:30 am', '1:00', '2:30', '4:00', '5:30'], 'No. 17'),
        ('Tue', 'December 22', ['3:00', '5:00'], 'No. 17'), ('Wed', 'December 23', ['3:00', '5:00'], 'No. 17')]
tbl = ''.join(f'<tr><th scope="row">{d} {dt}</th><td class="amx-tm">{", ".join(t)}</td><td>{e}</td></tr>' for d, dt, t, e in rows)
santa = f'''<section class="rtt-mp-sec amx" id="santa" aria-labelledby="amx-santa-h"><h2 id="amx-santa-h">The Santa Express, and every train left this December</h2>
<ol class="amx-list" role="list"><li class="amx-trip amx-trip--xmas"><div class="amx-trip__n"><b>1</b><span>hour</span></div><div class="amx-trip__b"><h3>Santa Express to Glen Rock</h3><p class="amx-trip__k">Weekends to December 23, from the yellow station in New Freedom</p><p>Kris Kringle rides the hour to Glen Rock and back, working his way down the aisle so every child gets a visit, and the ones on the nice list get a gift. When you pull back into New Freedom, the ticket covers hot chocolate and a cookie in the NCR engine house. The model train room there only opens for the Santa trains, and fiddler Keith Engle wanders through playing while kids press their noses to the layout.</p><p class="amx-trip__fare">$44.99 adults 13 and up, $29.99 children 2 to 12. Under 2 ride free on a lap, or buy a seat if you want one for them.</p><div class="amx-trip__act">{bk(407206, "Pick a Santa Express seat", "santa")}<a class="amx-link" href="{XP}">Our Santa Express guide</a></div></div></li></ol>
<h3 class="amx-h3">Departures still on the calendar</h3>
<div class="amx-tbl amx-tbl--times"><table><caption class="rtt-sr">Santa Express departures left in December 2026, with the engine on each</caption><thead><tr><th scope="col">Day</th><th scope="col">Departures (pm unless marked)</th><th scope="col">Engine</th></tr></thead><tbody>{tbl}</tbody></table></div>
<p>Saturdays, Sundays and the two trains before Christmas go behind steam engine No. 17. The Friday evening runs use a diesel, which is worth knowing if your child is set on seeing steam. Nothing runs on Christmas Eve or Christmas Day.</p>
<h3 class="amx-h3">The rest of the 2026 Christmas lineup</h3>
<p>The Santa Express closes a holiday season that opened in mid November. These trains have already run this year, but most return each fall, so they are the ones to watch for in 2027.</p>
<ul class="amx-cal" role="list"><li><b>Tails on the Rails</b><span>Saturday, November 14, 2026, one hour rides at 11 am and 1 pm through Heritage Rail Trail County Park, with dogs on board and stories about the towns along the way. Part of every ticket went to The Animal Rescue, Inc. Adults (13+) $32.99, children 2 to 12 $19.99, under 2 on a lap.</span></li><li><b>A Cowboy Christmas</b><span>Saturday, November 21. The Green Gang tries to make off with Santa&rsquo;s bag of goodies and the good guys win it back. Riders meet Cowboy Santa and his elves, and every child gets a treat from the bag. Adults (12 and up) $42.99, children 2 to 12 $29.99.</span></li><li><b>Santa Paws Express</b><span>Also November 21. Pets ride free, get their own treat bag and pose with Santa, so bring a camera. Adults $34.99, children 2 to 12 $21.99.</span></li><li><b>Christmas Elves Express</b><span>Friday, November 27 to Sunday, November 29, Thanksgiving weekend. Kids help the elves remember who Santa really is, with characters, music, dancing and snow. Adults (12 and up) $42.99, children 2 to 12 $29.99.</span></li></ul>
<p class="amx-note">Santa departures, engines and fares read from the railroad&rsquo;s FareHarbor calendar on December 8, 2026, when every departure listed still had seats. Earlier 2026 dates and fares come from the railroad&rsquo;s own event listings. Tickets are sold by the railroad through FareHarbor; Rally may earn a commission, at no cost to you.</p></section>'''

# 2. History
years = [('1838', 'The line reaches York from Baltimore, and the Howard Tunnel is cut south of the city through solid slate.'),
         ('1855', 'Several early lines become the Northern Central Railway on January 1, linking Baltimore with the Susquehanna.'),
         ('1857', 'James Buchanan rides from York to Baltimore on the way to his inauguration, the first president to use the line.'),
         ('1863', 'In June, Confederate troops burn more than 24 railroad bridges in York County. In November, Lincoln changes trains at Hanover Junction for Gettysburg.'),
         ('1865', 'On April 21, Lincoln&rsquo;s nine-car funeral train comes back over the same track, stopping in York on the way to Harrisburg.'),
         ('1914', 'The Pennsylvania Railroad, already in control, leases the Northern Central for 999 years.'),
         ('1972', 'Tropical Storm Agnes wrecks bridges and roadbed. South of the Maryland border the line is abandoned and its rails are gone by 1976.'),
         ('1985', 'On January 14 the Stewartstown Railroad runs the first train over the reopened Pennsylvania section.'),
         ('1995', 'The New Freedom station is added to the National Register of Historic Places.'),
         ('1999', 'The rail trail beside the track is finished, and a new New Freedom station rises on the site of the original.'),
         ('2013', 'The nonprofit, then called Steam into History, opens on June 1 with No. 17 running to Hanover Junction.'),
         ('2020', 'The group renames itself the Northern Central Railway of York. Trips reach the Howard Tunnel the next year.'),
         ('2025', 'No. 17 comes home from its rebuild on November 19, in time for the Christmas trains.')]
yl = ''.join(f'<li><b>{y}</b><span>{t}</span></li>' for y, t in years)
story = f'''<section class="rtt-mp-sec amx" id="story" aria-labelledby="amx-story-h"><h2 id="amx-story-h">The railroad Lincoln rode to Gettysburg</h2>
<p>For more than a century the Northern Central was a main line between Baltimore and Harrisburg, and that is why so much American history rolled through these small York County towns. In the Civil War it was a vital north to south route for Union troops and supplies. During Lee&rsquo;s invasion in June 1863, Confederate soldiers tore up its bridges, rolling stock and telegraph lines, and after the Battle of Gettysburg the same trains carried wounded soldiers to hospitals in York, Baltimore and Harrisburg.</p>
<p>That November, President Lincoln rode north over these rails to Hanover Junction and changed trains there for Gettysburg and the short speech he gave at the cemetery. The Hanover Junction depot still stands, is on the National Register of Historic Places, and is where the longer trips stop today. Much of the countryside between New Freedom and the junction looks much as it did when his train passed.</p>
<h3 class="amx-h3">Two founders and a steam engine</h3>
<p>Today&rsquo;s railroad grew out of the dream of William H. Simpson and D. Reed Anderson. Bill Simpson was a lifelong train lover from Ithaca, New York, an Air Force Academy graduate and Harvard Law alumnus who led Susquehanna Pfaltzgraff in York for years. He championed building a new steam engine for the line, and died in 2012, before he could see it run. The trains started on June 1, 2013 under the name Steam into History. The steam locomotive carries Simpson&rsquo;s name and the combine car carries Anderson&rsquo;s. The organization is a 501(c)(3) educational and charitable nonprofit, and on many trips interpreters in period dress narrate the ride.</p>
<ul class="amx-time" role="list">{yl}</ul>
<p class="amx-note">The railroad&rsquo;s rail line and organization history pages have the full chronology, from the Penn Central bankruptcy to York County buying the line in 1990. The <a href="/museums/stewartstown-railroad-pennsylvania">Stewartstown Railroad</a>, whose train reopened this stretch in 1985, has its own page with us.</p></section>'''

# Watch, photos, don't miss (history continued)
vid2 = vid.replace('class="rtt-mp-sec rtt-rv" aria-labelledby="video"', 'class="rtt-mp-sec amx" id="see" aria-labelledby="video"')
gal2 = gal.replace('class="rtt-mp-sec rtt-rv" aria-labelledby="photos"', 'class="rtt-mp-sec amx amx-gal" aria-labelledby="photos"')
dont = '''<section class="rtt-mp-sec amx" aria-labelledby="amx-miss-h"><h2 id="amx-miss-h">Five things not to miss</h2>
<ul class="amx-cal" role="list"><li><b>No. 17, the William H. Simpson</b><span>A faithful replica of an 1860s 4-4-0 American Standard steam engine, named for the founder who dreamed it up.</span></li><li><b>Howard Tunnel</b><span>The historic tunnel 14 miles north of New Freedom, turnaround for the longest trips.</span></li><li><b>Hanover Junction depot</b><span>Where Lincoln changed trains for Gettysburg; on the National Register, with a museum inside.</span></li><li><b>The caboose</b><span>Climb up to the cupola seats for a view down the length of the train.</span></li><li><b>New Freedom station museum</b><span>The small railroad museum York County Parks added when the depot where every trip begins was rebuilt. The station went on the National Register in 1995.</span></li></ul></section>'''

# 3. Booking: rides, engines, cars, trail, year
X = lambda mi: 40 + mi * 45
stops = [(0, 'New Freedom'), (1, 'Railroad'), (5, 'Glen Rock'), (9, 'Hanover Jct.'), (10, 'Seven Valleys'), (14, 'Howard Tunnel')]
svg = ('<figure class="amx-prof" aria-labelledby="amx-prof-c"><svg viewBox="0 0 720 210" role="img" aria-labelledby="amx-prof-t amx-prof-d"><title id="amx-prof-t">The line north from New Freedom, drawn to scale</title>'
       '<desc id="amx-prof-d">The track runs 14 miles north from New Freedom past the town of Railroad to Glen Rock at mile 5, Hanover Junction at mile 9, Seven Valleys at mile 10 and the Howard Tunnel at mile 14. Bars below show how far each trip goes before it turns back.</desc>'
       f'<path d="M{X(0)} 70H{X(14)}" stroke="#231c19" stroke-width="3"/><path d="M{X(0)} 78H{X(14)}" stroke="#231c19" stroke-width="3"/>'
       + ''.join(f'<path d="M{X(m/2)} 66v16" stroke="#8a7f75" stroke-width="2"/>' for m in range(0, 29))
       + f'<rect x="{X(14)-14}" y="58" width="28" height="32" rx="14" fill="#231c19"/>'
       + '<g class="amx-svg-dot">' + ''.join(f'<circle cx="{X(m)}" cy="74" r="{7 if m in (0,14) else 5}"/>' for m, _ in stops[:-1]) + '</g>'
       + '<g class="amx-svg-l">' + ''.join(f'<text x="{X(m)}" y="{44 if i % 2 == 0 else 28}" text-anchor="{"start" if m == 0 else "end" if m == 14 else "middle"}">{n}</text>' for i, (m, n) in enumerate(stops)) + '</g>'
       + '<g class="amx-svg-trip">' + ''.join(f'<path d="M{X(0)} {y}H{X(m)}" stroke="{c}" stroke-width="6"/><text x="{X(m)+8}" y="{y+4}">{t}</text>' for m, y, c, t in [(5, 112, '#1f3326', '1 hr'), (9, 136, '#8c1005', '2&#189; hr'), (10, 160, '#b8862a', '2&#189; hr'), (14, 184, '#231c19', '')]) + f'<text x="{X(14)-6}" y="202" text-anchor="end">3&#189; hr</text></g>'
       '</svg><figcaption id="amx-prof-c">Drawn to scale. Mile 0 is the New Freedom station, about a mile north of the Maryland line.</figcaption></figure>')
trips = f'''<section class="rtt-mp-sec amx amx-trips" id="trips" aria-labelledby="amx-trips-h"><h2 id="amx-trips-h">Four ways to ride the rest of the year</h2>
<p>Every regular train leaves the yellow station in New Freedom, runs north up the Codorus valley toward York and turns back at one of four places. Pick the turnaround and you have picked the length of your day.</p>
{svg}
<ol class="amx-list" role="list">
<li class="amx-trip"><div class="amx-trip__n"><b>1</b><span>hour</span></div><div class="amx-trip__b"><h3>Glen Rock Express</h3><p class="amx-trip__k">10 miles round trip, turning at Glen Rock</p><p>The toddler trip. The train climbs gently past the town of Railroad to Glen Rock, a mill town that grew up around the tracks, and comes straight home. Most character and holiday trains, the Santa Express among them, use this same hour.</p><p class="amx-trip__fare">$32.99 adults 13 and up, $19.99 children 2 to 12, as listed for 2027 dates. Under 2 ride on a lap.</p><div class="amx-trip__act">{bk(374698, "See Glen Rock dates", "glen-rock")}</div></div></li>
<li class="amx-trip"><div class="amx-trip__n"><b>2&#189;</b><span>hours</span></div><div class="amx-trip__b"><h3>Hanover Junction Flyer</h3><p class="amx-trip__k">20 miles round trip, with a stop where Lincoln changed trains</p><p>The history trip. At Hanover Junction you usually step off for about 20 minutes to walk through the rebuilt station, which York County Parks runs as a small railroad museum. On the railroad&rsquo;s Lincoln trips, held on select dates, living historian Bob Gleason rides along as Lincoln and recites the Gettysburg Address.</p><p class="amx-trip__fare">Fares are posted with each date. The 2027 Flyer dates were not up yet on December 8, 2026.</p><div class="amx-trip__act">{al("history", "Email me when dates open")}{bk(374792, "Check the Flyer page", "hanover-junction", False)}</div></div></li>
<li class="amx-trip"><div class="amx-trip__n"><b>2&#189;</b><span>hours</span></div><div class="amx-trip__b"><h3>Seven Valleys trains</h3><p class="amx-trip__k">22 miles round trip, mostly for grown-ups</p><p>One mile past Hanover Junction. This turnaround is used for the adult trains: cocktail and happy hour runs in the two heavyweight coaches nicknamed the Trail Sisters, and murder mystery nights. Most are 21 and over, so think date night rather than family day.</p><p class="amx-trip__fare">Prices vary by event.</p></div></li>
<li class="amx-trip"><div class="amx-trip__n"><b>3&#189;</b><span>hours</span></div><div class="amx-trip__b"><h3>Howard Tunnel Special</h3><p class="amx-trip__k">28 miles round trip, through an 1830s tunnel</p><p>The longest regular trip runs all the way through the Howard Tunnel, a 275 foot bore that the railroad calls the second oldest active passenger rail tunnel in the country. No road reaches it; you get there by this train or on foot or bike along the trail. Three and a half hours is a long sit for small children, so this one suits older kids best.</p><p class="amx-trip__fare">$64.99 adults and $39.99 children 5 to 12 behind a diesel; $69.99 and $48.99 behind No. 17. Two 2027 dates were already on sale on December 8: May 19 with No. 17 and July 13 with a diesel.</p><div class="amx-trip__act">{bk(613397, "Book May 19 with No. 17", "howard-tunnel-17")}{bk(374804, "Diesel dates", "howard-tunnel", False)}</div></div></li>
</ol>
<p class="amx-note">Ride lengths and distances are the railroad&rsquo;s own. Fares as the railroad&rsquo;s FareHarbor pages listed them, checked December 8, 2026; every ticket includes a $3 preservation fee for the upkeep of the engines and cars. Tickets are sold by the railroad through FareHarbor; Rally may earn a commission, at no cost to you.</p></section>'''

engines = '''<section class="rtt-mp-sec amx" id="engines" aria-labelledby="amx-eng-h"><h2 id="amx-eng-h">Steam or diesel: who pulls your train</h2>
<p>The railroad owns three engines, and the ticket calendar names the one on every departure. If seeing steam is the whole point for your child, look at that line before you pay.</p>
<dl class="amx-roster"><div><dt><b>No. 17, William H. Simpson</b><span>Steam, delivered 2013</span></dt><dd>Built new by Kloke Locomotive Works in Elgin, Illinois, between 2010 and 2013 as a replica of an 1863 American type 4-4-0. It burns oil, not coal. In November 2024 it went to the Strasburg Railroad for its federal 1,472 day overhaul and came back to New Freedom exactly a year later, on November 19, 2025. In a normal year it makes its season debut over Memorial Day weekend.</dd></div><div><dt><b>No. 6076, the Workhorse</b><span>Diesel, EMD GP9, built 1957</span></dt><dd>Built for the Pennsylvania Railroad, which ran this line for most of the 20th century, so it is back on home rails. It came from the Adirondack Scenic Railroad and has 1,750 horsepower.</dd></div><div><dt><b>No. 32</b><span>Diesel, GE 80 ton center cab</span></dt><dd>Rebuilt for the US Army in 1991 and used at Letterkenny Army Depot in Chambersburg until 2013, it joined the railroad in September 2024. Listen for it: it blows a steam whistle.</dd></div></dl></section>'''

cars_list = [('New Freedom', '1860s style coach, seats 50', 'Plush red seats that flip to face forward, named for the railroad&rsquo;s home town.', 50),
             ('Abraham Lincoln', '1870s style coach, seats 54', 'The biggest car, with Victorian trim and green seats. The name remembers Lincoln&rsquo;s 1863 ride and his funeral train, which passed over these rails on April 21, 1865.', 54),
             ('D. Reed Anderson', '1880s style combine, seats 26', 'Restored 1920s Hale and Kilburn walkover seats and the train&rsquo;s two restrooms, which riders in every car can reach. The station&rsquo;s wheelchair lift serves this car.', 26),
             ('South Branch', 'Open-air style coach, seats 35', 'Cushioned seats down the middle facing out at the big windows, plus wicker chairs. Named for the south branch of Codorus Creek, which the track follows.', 35),
             ('Caboose 613', 'Restored caboose, seats 12', 'Air conditioned, with its own restroom and cupola seats up top. Often booked for birthday parties.', 12),
             ('Gondola 8146', 'Open gondola, built 1906, carries 40', 'Rebuilt by the railroad&rsquo;s mechanics in 2022 to carry riders and bikes on Bike Aboard trips: 8 bench seats and room for 32 standing.', 40)]
cx, cg = 8, []
cg.append('<rect x="8" y="30" width="96" height="38" rx="5" fill="#231c19"/><path d="M20 30v-14h14v14" fill="#231c19"/><circle cx="30" cy="72" r="7" fill="#231c19"/><circle cx="62" cy="72" r="9" fill="#8c1005"/><circle cx="88" cy="72" r="9" fill="#8c1005"/>')
cx = 112; labels = []
for n, k, d, seats in cars_list:
    w = 48 + seats * 1.6
    fill = '#8c1005' if n.startswith('Caboose') else '#b8862a' if n.startswith('Gondola') else '#e6dcc8'
    cg.append(f'<path d="M{cx-8} 52h8" stroke="#231c19" stroke-width="2"/><rect x="{cx}" y="{40 if n.startswith("Gondola") else 30}" width="{w:.0f}" height="{28 if n.startswith("Gondola") else 38}" rx="4" fill="{fill}" stroke="#231c19" stroke-width="2"/>')
    if n.startswith('Caboose'): cg.append(f'<rect x="{cx + w/2 - 12:.0f}" y="18" width="24" height="12" fill="#8c1005" stroke="#231c19" stroke-width="2"/>')
    cg.append(f'<circle cx="{cx+12}" cy="72" r="5" fill="#231c19"/><circle cx="{cx+w-12:.0f}" cy="72" r="5" fill="#231c19"/>')
    labels.append(f'<text x="{cx + w/2:.0f}" y="{90 if len(labels) % 2 == 0 else 104}" text-anchor="middle">{n.replace("D. Reed Anderson", "Anderson").replace("Abraham Lincoln", "Lincoln")}</text>')
    cx += w + 8
consist = f'<svg class="amx-consist" viewBox="0 0 {cx:.0f} 110" role="img" aria-label="The train in order: engine, then the New Freedom, Abraham Lincoln, D. Reed Anderson and South Branch coaches, caboose 613 and gondola 8146, each drawn to the length of its seating">' + ''.join(cg) + '<g class="amx-svg-l">' + ''.join(labels) + '</g></svg>'
roster = ''.join(f'<div><dt><b>{n}</b><span>{k}</span></dt><dd>{d}</dd></div>' for n, k, d, s in cars_list)
cars = f'''<section class="rtt-mp-sec amx amx-cars" id="cars" aria-labelledby="amx-cars-h"><h2 id="amx-cars-h">Pick your car, then your seat</h2>
<p>When you book online, FareHarbor shows a seat map and you choose your own seats, car by car. The coaches are built to look like the 1860s to 1880s, with coal stoves for winter and windows that open in summer. Each car below is drawn to the size of its seating.</p>
{consist}
<dl class="amx-roster">{roster}</dl>
<p>Two heavyweight coaches nicknamed the Trail Sisters, the Pacific Trail and the Overland Trail, joined in December 2023. They run on trips listed as Aboard the Trail Sisters and on the High Tea and cocktail trains, and each has a restroom. The Santa Express seat map lists the four 1800s style coaches.</p>
<p><b>Wheelchairs and walkers:</b> book seats in the D. Reed Anderson car. It takes a chair up to 23 inches wide that stays aboard (there are no tie-down straps), or the crew will store a folding chair for the ride. The lift is only at New Freedom, and the onboard restrooms are not accessible; the station&rsquo;s are. If that car shows no seats, call and the railroad will sort it out with you. Riders have told of staff phoning the day before to plan a wheelchair boarding.</p></section>'''

trail = '''<section class="rtt-mp-sec amx" id="trail" aria-labelledby="amx-trail-h"><h2 id="amx-trail-h">The rail trail beside the track</h2>
<p>The train shares its corridor with the York County Heritage Rail Trail County Park: 27 miles of trail from the Mason-Dixon Line just south of New Freedom, through Glen Rock, Hanover Junction, Seven Valleys and the Howard Tunnel, to the Colonial Courthouse in York. Over the state line it keeps going about 20 more miles into Maryland. You will see walkers and cyclists for almost the whole ride, and kids love waving at them.</p>
<div class="amx-depots"><div><h3>Bike one way, ride back</h3><p>From May through October the railroad runs monthly Bike Aboard trips, carrying you and your bike in the open gondola for one direction. Only Class 1 e-bikes are allowed on the trail and on these trips.</p></div><div><h3>Pedal the rails</h3><p>American Rail Bike Adventures, a separate company, runs rail bikes on the line Friday through Sunday: a 7 mile round trip through the Howard Tunnel, about 1&#189; to 2 hours, from the trail lot at 101 Church Street in Seven Valleys.</p></div></div></section>'''

cal = [('Little kids', 'The Eggspecially Fun Bunny Run, Pirates and Pixies, princess trains, ice cream trains and the Pumpkin Patch Express'),
       ('History', 'Lincoln trips to Hanover Junction, the Great Northern Central Train Raid with live actors as Union and Confederate soldiers, and Memorial Day trains'),
       ('Scenery', 'Fall foliage trips to Glen Rock, Hanover Junction and the Howard Tunnel, and Bike Aboard from May through October'),
       ('Holidays', 'The Halloween Express, A Cowboy Christmas, Santa Paws, the Christmas Elves Express, the Santa Express, a Glen Rock Carolers special and the High Tea Express to the Glen Rock Mill Inn ($82.99, ages 13 and up)'),
       ('Dogs', 'Tails on the Rails, one of the few trains where pets ride along'),
       ('Grown-ups', 'Ales on the Rails, cocktail and mimosa trains and murder mysteries; bar service runs on select trips and you cannot bring your own alcohol')]
opts = [('steam', 'No. 17 steam days', True), ('spring', 'Easter and spring', False), ('history', 'Lincoln and Hanover Junction', False), ('fall', 'Fall foliage and pumpkins', False), ('howard-tunnel', 'Howard Tunnel', False), ('santa-2027', 'Santa Express 2027', True)]
year = f'''<section class="rtt-mp-sec amx amx-year" id="year" aria-labelledby="amx-year-h"><h2 id="amx-year-h">The NCR year</h2>
<p>The railroad posts its calendar a few months at a time, and most of its themed trains come back every year. On December 8, 2026 only a handful of 2027 dates were up. Here is the usual lineup, sorted by who it suits.</p>
<ul class="amx-cal" role="list">{''.join(f'<li><b>{a}</b><span>{b}</span></li>' for a, b in cal)}</ul>
<form class="amx-alert" id="ticket-alerts" novalidate aria-labelledby="amx-alert-h"><h3 id="amx-alert-h">One email when 2027 tickets open</h3><p>Tell us which trains you would ride. We watch the railroad&rsquo;s calendar and write when seats go on sale.</p>
<fieldset><legend class="rtt-sr">Trains to hear about</legend>{''.join(f'<label><input type="checkbox" name="s" value="{v}"{" checked" if c else ""}><span>{l}</span></label>' for v, l, c in opts)}</fieldset>
<div class="amx-alert__row"><label class="rtt-sr" for="amx-email">Your email</label><input id="amx-email" type="email" autocomplete="email" inputmode="email" placeholder="you@example.com" required><button type="submit" class="amx-btn amx-btn--go"><span>Email me the dates</span></button></div><p class="amx-alert__err" role="alert"></p><p class="amx-alert__fine">Sent by Rally Takes the Train, not by the railroad. One click unsubscribes you. <a href="/privacy">Privacy policy</a></p><p class="amx-alert__ok" role="status" hidden></p></form></section>'''

# 4. Kids, before you go
kids = '''<section class="rtt-mp-sec amx" id="kids" aria-labelledby="amx-kids-h"><h2 id="amx-kids-h">Which trip for which kid</h2>
<ul class="amx-age" role="list"><li><b>Under 5</b><span>The one hour Glen Rock trips: the Santa Express in December or the Easter bunny run in spring. Under 2 ride on a lap.</span></li><li><b>5 to 9</b><span>Hanover Junction, where the 20 minute stop breaks up the ride, or any No. 17 day for engine fans.</span></li><li><b>10 and up</b><span>The Howard Tunnel Special, or a Lincoln trip if they are studying the Civil War.</span></li></ul>
<p>The themed weekends are built for families: kids meet cowboys, presidents and princesses on board. Strollers stay at the station; infant carriers can come aboard unless the train is full. Snacks and drinks with lids are fine, and the gift shop sells both. It opens an hour before departure, and the little New Freedom freight museum next door fills the wait. The windows really open, so keep hands and heads inside, because the train passes close to branches and rock.</p>
<p>For train obsessed kids aged 6 to 12 there is a week-long S.T.E.A.M. summer camp in New Freedom, the STEAM Ahead Summer Camp, split into Junior Engineers (6 to 8) and Senior Engineers (9 to 12) and ending with a chartered train ride and graduation. It was $235 a camper in 2026, and camp families have received a free train ride. The railroad also runs S.T.E.A.M. programs for younger children and hosts birthday parties in a private car.</p></section>'''

MAP = 'https://www.google.com/maps/search/?api=1&amp;query=Northern%20Central%20Railway%20of%20York%2C%20117%20N%20Front%20St%2C%20New%20Freedom%2C%20PA%2017349'
before = f'''<section class="rtt-mp-sec amx" id="before" aria-labelledby="amx-before-h"><h2 id="amx-before-h">Know before you go</h2>
<div class="amx-depots"><div><h3>Historic New Freedom Train Station</h3><p>117 North Front Street, New Freedom, PA 17349. The yellow building beside the tracks, about 4 miles from the Shrewsbury exit of I-83 and about a mile north of the Mason-Dixon Line. Every excursion boards here, and the office is here too.</p>{ext(MAP, "Directions")}</div><div><h3>Reach the railroad</h3><p>Call <a href="tel:+17179422370">(717) 942-2370</a> or email <a href="mailto:info@northerncentralrailway.com">info@northerncentralrailway.com</a>. The engine house is at 2 West Main Street in New Freedom, and mail goes to PO Box 128, New Freedom, PA 17349.</p><p class="amx-soc">{ext("https://northerncentralrailway.com/", "Website")} {ext("https://www.facebook.com/NCRailway", "Facebook")} {ext("https://www.instagram.com/northern_central_railway", "Instagram")} {ext("https://www.youtube.com/@northerncentralrailway2451", "YouTube")}</p></div></div>
<ul class="amx-dos" role="list"><li><b>Arrive 30 minutes early.</b> Park in the small lots near the station or on Front Avenue and North Front Street; marked accessible spaces are right behind the station.</li><li><b>Check in at the gift shop</b> for boarding passes. Your online booking is only an email confirmation.</li><li><b>Rain or shine.</b> Trains leave on time whatever the weather. If the railroad cancels, it contacts you to rebook.</li><li><b>No refunds, but you can move.</b> Email or call before your train and the railroad will shift your tickets to another date or trip.</li><li><b>Dogs:</b> only service dogs on regular trains; pets ride on specials like Tails on the Rails and Santa Paws.</li><li><b>No smoking or vaping</b> anywhere on the property.</li><li><b>Groups of 15 or more</b> get special pricing on scheduled trips, or can book a whole car or train for 1, 2&#189; or 3&#189; hours with dining options. Give at least 30 days notice: call (717) 942-2370 ext. 101 or use the group sales form.</li><li><b>Gift cards</b> are sold online, and annual memberships include unlimited rides: $150 for one person, $250 with a guest, $400 for two adults and two children, with some busy trains excluded.</li></ul>
<p>Riders who leave reviews tend to mention the same things: friendly staff, clean bathrooms, good narration, farm and forest scenery, and the fun of walking between cars on the longer trips. As a nonprofit, the railroad depends on its riders; you can help by donating, giving a gift card, booking a group outing or just buying a ticket.</p></section>'''

share = f'''<aside class="amx amx-share amx-share--noimg" aria-labelledby="amx-share-h" data-ke-skip><div><h2 id="amx-share-h">Coming with grandparents or friends?</h2><p>Send them the Santa times, the four rides, the fares and where to park in one link.</p><div class="amx-share__b"><button type="button" class="amx-btn amx-btn--go" data-amx-share="native" hidden>Share</button><button type="button" class="amx-btn" data-amx-share="copy">Copy link</button>{''.join(f'<a class="amx-chip" data-amx-share="{k}" data-ke-skip data-no-rbo{"" if k in ("sms","email") else " target=\"_blank\" rel=\"noopener\""} href="#">{l}</a>' for k, l in [("sms","Text"),("whatsapp","WhatsApp"),("facebook","Facebook"),("pinterest","Pinterest"),("email","Email"),("x","X"),("threads","Threads"),("bluesky","Bluesky"),("reddit","Reddit")])}</div></div></aside>'''

rally2 = rally_sec.replace('class="rtt-mp-sec rtt-mp-rally rtt-rv"', 'class="rtt-mp-sec amx rtt-mp-rally"')
srcs = [('https://northerncentralrailway.com/', 'Northern Central Railway of York official website'), ('https://northerncentralrailway.com/faqs/', 'FAQ, accessibility and trip lengths'),
        ('https://northerncentralrailway.com/santa-express/', 'Santa Express'), ('https://northerncentralrailway.com/coach-accommodations/', 'Coach cars and locomotive power'),
        ('https://northerncentralrailway.com/ncr-rail-line-history/', 'Rail line history'), ('https://northerncentralrailway.com/ncr-organization-history/', 'Organization history'),
        ('https://northerncentralrailway.com/new-freedom/', 'New Freedom station'), ('https://northerncentralrailway.com/restoration-projects/william-h-simpson-no-17/', 'No. 17 rebuild'),
        (FHALL.replace('?asn=fhdn&amp;asn-ref=rallytakesthetrain-usd&amp;ref=rallytakesthetrain-usd&amp;full-items=yes&amp;flow=no', ''), 'The railroad&rsquo;s FareHarbor ticket pages and calendar'),
        ('https://yorkcountypa.gov/1004/York-County-Heritage-Rail-Trail-Park', 'York County Parks: Heritage Rail Trail County Park'),
        ('https://www.facebook.com/NCRailway', 'Northern Central Railway of York on Facebook'), ('https://www.instagram.com/northern_central_railway', 'Northern Central Railway of York on Instagram'),
        ('https://www.youtube.com/@northerncentralrailway2451', 'Northern Central Railway of York on YouTube'), ('https://en.wikipedia.org/wiki/Northern_Central_Railway_of_York', 'Northern Central Railway of York on Wikipedia')]
sources = '<details class="rtt-post__box rtt-mu-src"><summary class="rtt-post__box-k">Sources</summary><ul>' + ''.join(f'<li><a href="{u}" target="_blank" rel="noopener">{t}{SR}</a></li>' for u, t in srcs) + '</ul><p>Rides, Santa times, fares and policies checked December 8, 2026 on the railroad&rsquo;s own site and ticket pages. History from the railroad&rsquo;s history pages and, for older facts, Wikipedia, first checked October 19, 2026.</p></details>'

faqs = [
 ('What Christmas trains does the Northern Central Railway run?', 'The Santa Express to Glen Rock runs weekends through December 23, 2026, with Kris Kringle on board and hot chocolate and a cookie in the engine house afterward. Earlier in the season the railroad ran Tails on the Rails, A Cowboy Christmas, the Santa Paws Express and the Christmas Elves Express. Our <a href="/christmas-train-rides/pennsylvania/santa-express-new-freedom">Santa Express guide</a> has dates and seats.'),
 ('How long is the New Freedom train ride?', 'It depends on the trip. The Glen Rock Express and the Santa Express take one hour for 10 miles round trip. The Hanover Junction Flyer and the Seven Valleys trains take two and a half hours, and the Howard Tunnel Special takes three and a half hours for 28 miles.'),
 ('How much are Northern Central Railway tickets?', 'The one hour Glen Rock Express is $32.99 for adults 13 and up and $19.99 for children 2 to 12, as listed for 2027. The Santa Express is $44.99 and $29.99. The Howard Tunnel Special is $64.99 for adults and $39.99 for children 5 to 12, or $69.99 and $48.99 behind steam engine No. 17. Every ticket includes a $3 preservation fee, and groups of 15 or more get special pricing.'),
 ('What is the New Freedom train schedule?', 'For the rest of 2026 only the Santa Express runs: December 11 at 6:00 pm, December 12, 13, 19 and 20 at 10:00, 11:30, 1:00, 2:30, 4:00 and 5:30, December 18 at 6:00 pm, and December 22 and 23 at 3:00 and 5:00. The railroad posts the 2027 calendar a few months at a time; on December 8, 2026 only a handful of 2027 dates were listed.'),
 ('What is Northern Central Railway No. 17?', 'No. 17, the William H. Simpson, is the railroad&rsquo;s steam locomotive, a replica of an 1860s 4-4-0 American Standard engine. Kloke Locomotive Works built it between 2010 and 2013, and it is named for the co-founder who died before seeing it run.'),
 ('When does the No. 17 steam engine run?', 'No. 17 came back from its 1,472 day federal overhaul at the Strasburg Railroad on November 19, 2025, and pulls the weekend and pre-Christmas Santa Express trains this December. In a normal year it makes its season debut over Memorial Day weekend. The ticket calendar names the engine on every departure.'),
 ('Where do you board the Northern Central Railway?', 'At the Historic New Freedom Train Station, 117 North Front Street, New Freedom, PA 17349, about 4 miles from the Shrewsbury exit of I-83. Park in the small lots nearby or on Front Avenue and North Front Street, check in at the gift shop and arrive 30 minutes before boarding.'),
 ('Who owns the Northern Central Railway of York?', 'It is a 501(c)(3) educational and charitable nonprofit founded by William H. Simpson and D. Reed Anderson. Its office is at the New Freedom station, the engine house is at 2 West Main Street, and mail goes to PO Box 128, New Freedom, PA 17349. Call (717) 942-2370 or email info@northerncentralrailway.com.'),
 ('Is the Northern Central Railway the same as Steam into History?', 'Yes. The nonprofit began running trains as Steam into History on June 1, 2013 and renamed itself the Northern Central Railway of York in February 2020.'),
 ('What does the Northern Central Railway route look like on a map?', 'Trains start at New Freedom and run north. The town of Railroad is about 1 mile up the line, Glen Rock 5 miles, Hanover Junction 9 miles, Seven Valleys 10 miles and the Howard Tunnel 14 miles. The York County Heritage Rail Trail runs beside the track and links the same towns.'),
 ('Did Abraham Lincoln ride this railroad?', 'Yes. In November 1863 Lincoln rode north from Baltimore over the Northern Central to Hanover Junction and changed there for Gettysburg to give the Gettysburg Address. The Hanover Junction depot still stands and is on the National Register of Historic Places. On April 21, 1865, his funeral train passed over the same track, stopping in York.'),
 ('What was the Northern Central Railway&rsquo;s role in the Civil War?', 'The line between Harrisburg and Baltimore was a key route for Union troops and supplies. Confederate troops destroyed bridges, cars and telegraph lines along it in June 1863, burning more than 24 bridges in York County, and after Gettysburg the railroad carried wounded soldiers to hospitals in York, Baltimore and Harrisburg.'),
 ('Is there a railroad museum in New Freedom?', 'Yes. York County Parks added a small railroad museum when the New Freedom station was rebuilt, there is a little freight museum next to the gift shop, and the Hanover Junction depot, a stop on the longer trips, houses another museum. The model train room in the NCR engine house is open during the Santa Express.'),
 ('What is the Howard Tunnel?', 'An 1830s rail tunnel 14 miles north of New Freedom, 275 feet long, which the railroad calls the second oldest active passenger rail tunnel in the country. The Howard Tunnel Special, about three and a half hours, is the only train that goes through it, so it suits older kids better than toddlers.'),
 ('Is the Northern Central Railway good for kids?', 'Yes. The one hour Glen Rock trips are the right length for toddlers, themed weekends bring cowboys, presidents and princesses on board, and there are S.T.E.A.M. programs for young children plus a week-long STEAM Ahead Summer Camp for ages 6 to 12.'),
 ('What happens if it rains?', 'Trains run rain or shine and leave on time. The coaches are enclosed, with the South Branch set up as an open-air style car. If the railroad cancels a train, it contacts you to rebook.'),
 ('Can groups book the Northern Central Railway?', 'Yes. Groups of 15 or more get special pricing on scheduled trips or can book a whole car or train for 1, 2&#189; or 3&#189; hours, with dining options. The railroad needs at least 30 days notice; call (717) 942-2370 ext. 101 or use its group sales form.'),
 ('Can I bring a bike on the train?', 'On Bike Aboard trips, monthly from May through October, the open gondola carries you and your bike one way along the Heritage Rail Trail. Only Class 1 e-bikes are allowed. Rail bikes through the Howard Tunnel are run separately by American Rail Bike Adventures from Seven Valleys.'),
 ('Is the Northern Central Railway wheelchair accessible?', 'Partly. A wheelchair lift at the New Freedom station serves the D. Reed Anderson car, which takes chairs up to 23 inches wide without tie-down straps. There are no lifts at layover stops, and the onboard restrooms are not accessible, though the station&rsquo;s are. Call ahead and staff will plan your boarding.'),
 ('Can I get a refund on Northern Central Railway tickets?', 'No, all sales are final. The railroad will move your tickets to another date or trip if you cannot come; email info@northerncentralrailway.com or call (717) 942-2370. If the railroad cancels a train, it contacts you to rebook.')]
faqhtml = f'<h2 id="faq">Northern Central Railway of York: <em>{len(faqs)} questions riders ask</em></h2><div class="rtt-post__faq">' + ''.join(f'<details id="faq-{i+1}"><summary>{q}</summary><p>{a}</p></details>' for i, (q, a) in enumerate(faqs)) + '</div>'
crumb = o[o.find('<nav class="rtt-route-crumb"'):lm.start()]

# JSON-LD
txt = lambda x: H.unescape(re.sub(r'<[^>]+>', '', x))
g = graph['@graph']
for n in g:
    if n.get('@type') == 'FAQPage':
        n['mainEntity'] = [{"@type": "Question", "name": txt(q), "acceptedAnswer": {"@type": "Answer", "text": txt(a)}} for q, a in faqs]
    if n.get('@type') == 'Event': n['@type'] = 'ExhibitionEvent'
if not any(n.get('@id', '').endswith('#video') for n in g): g.append(video_node)
assert not any(n.get('@type') == 'Event' for n in g)
ld = '<script type="application/ld+json">' + json.dumps(graph, ensure_ascii=False).replace('</', '<\\/') + '</script>'

# CSS and JS from A&M, verbatim, plus small additions in the same system
css = am[am.find('<link rel="preconnect"'):am.find('<script id="amx-js"')]
extra = '''<style id="amx-css-ncr">
.rtt-post.rtt-post .amx ul.amx-time{list-style:none!important;margin:18px 0 8px!important;padding:0!important;border-left:4px solid var(--red)}
.rtt-post.rtt-post .amx .amx-time>li{display:grid;grid-template-columns:74px minmax(0,1fr);gap:0 14px;margin:0!important;padding:9px 0 9px 16px!important;border-bottom:1px solid var(--rule)}
.rtt-post.rtt-post .amx .amx-time>li::before,.rtt-post.rtt-post .amx .amx-time>li::marker{content:none!important;display:none!important}
.amx-time b{font:800 24px/1 "Archivo",sans-serif;font-stretch:66%;color:var(--red);font-variant-numeric:tabular-nums}
.amx-time span{font-size:15.5px;line-height:1.5}
.amx-tbl--times td.amx-tm{font:700 15px/1.45 "Nunito",sans-serif!important;white-space:normal!important}
.amx-tbl--times table{min-width:420px}
.amx-share--noimg{grid-template-columns:1fr!important;border-top:6px solid var(--red)}
.rtt-post.rtt-post .amx-soc{display:flex;flex-wrap:wrap;gap:6px 14px}
.rtt-post.rtt-post .amx-depots p a:not(.amx-link){color:var(--red)!important}
.rtt-post.rtt-post .amx a:not(.amx-btn):not(.amx-chip):not(.amx-link):not(.rtt-free__btn):not(.rtt-post__btn){color:var(--red)}
.rtt-post.rtt-post .amx-gal .rtt-gal a,.rtt-post.rtt-post .amx-gal .rtt-gal img{border-radius:3px}
.rtt-post.rtt-post .amx .rtt-vid{border-radius:3px}
.rtt-post.rtt-post section.amx>h2 em{font-style:normal}
.amx-page .rtt-mp-kidcta{margin:18px 0 6px}
</style>'''
js = am[am.find('<script id="amx-js"'):]
reps = [('NAMES={"fall":"Fall foliage trains","van-buren-winslow":"Van Buren to Winslow","springdale-van-buren":"Springdale to Van Buren","spring":"Spring trains and holidays","holiday-express":"Holiday Express 2027"}',
         'NAMES={"steam":"No. 17 steam days","spring":"Easter and spring trains","history":"Lincoln and Hanover Junction trains","fall":"Fall foliage and pumpkin trains","howard-tunnel":"Howard Tunnel Special","santa-2027":"Santa Express 2027"}'),
        ('U="https://www.rallytakesthetrain.com/museums/arkansas-and-missouri-railroad-springdale",T="Arkansas & Missouri Railroad: train rides from Springdale and Van Buren, cars and fares"',
         'U="https://www.rallytakesthetrain.com/museums/' + SLUG + '",T="Northern Central Railway of York: New Freedom train rides, Santa Express times, fares and tips"'),
        ('museum:"arkansas-missouri"', 'museum:"northern-central-railway"'), ('item_id:"arkansas-missouri"', 'item_id:"northern-central-railway"'),
        ('city:"Springdale"', 'city:"New Freedom"'), ('state:"Arkansas"', 'state:"Pennsylvania"'), ('b.set("city","Springdale")', 'b.set("city","New Freedom")'),
        ('"gate_version","amx-1"', '"gate_version","amx-ncry-1"'), ('"ride_id","ar-springdale"', '"ride_id","pa-newfreedom"'), ('ride:"ar-springdale"', 'ride:"pa-newfreedom"'),
        ('"railroad","Arkansas & Missouri Railroad"', '"railroad","Northern Central Railway of York"'), ('b.set("town","Springdale");b.set("state","Arkansas")', 'b.set("town","New Freedom");b.set("state","Pennsylvania")'),
        ('"Pick at least one trip."', '"Pick at least one train."'), ('"The trips, cars and fares for the A&M train: "', '"Santa Express times, rides, fares and parking for the New Freedom train: "')]
for a, b in reps:
    assert a in js, a
    js = js.replace(a, b)
assert 'Springdale' not in js and 'Arkansas' not in js and 'amx-1"' not in js, 'A&M leftovers in js'

adult = ('<div class="rtt-post rtt-mu-page rtt-mp amx-page rtt-mp-adult">' + tochtml + kidcta + santa + story + vid2 + gal2 + dont + trips + engines + cars + trail + year
         + kids + before + nearby + share + rally2 + more + claim + sources + faqhtml + crumb + ld + css + extra + js + '</div>')
body = top + adult + '\n' + book
open(W + 'new.html', 'w').write(body)
print('ok', len(body), 'faqs', len(faqs))
