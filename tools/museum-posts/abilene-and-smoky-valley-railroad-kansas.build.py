# Abilene & Smoky Valley Railroad: Dec 8 2026 upgrade into the A&M (amx) design, per RULE ZERO and RULE ONE.
# Keeps the verified top (crumb, kids toggle, Rally's Train Explorer, Museum Verified certificate, glance, contact,
# passport, custom coloring book), the photo gallery, nearby, claim box and cross-links. Drops the flip book,
# Bring Rally along and the book button in the kids chapter (RULE ZERO).
import re, json, html as H
W = '/home/claude/museum-work/abilene-and-smoky-valley-railroad-kansas/'
SLUG = 'abilene-and-smoky-valley-railroad-kansas'
o = open(W + 'orig.html').read()
am = open('/tmp/am_repair.html').read()

def between(s, a, b, start=0):
    i = s.index(a, start); j = s.index(b, i) + len(b); return s[i:j]

BOOK0 = '<div class="rtt-mp-adult"><!-- /rtt-post'
A0 = '<div class="rtt-post rtt-mu-page rtt-mp rtt-mp-adult">'
top = o[:o.index(BOOK0)]
# RULE ZERO in the kids chapter: keep the custom coloring book, drop the book plug and the Amazon button
kr_old = between(top, '<span class="kz-k">From Rally</span>', '<button type="button" class="kz-say"')
kr_new = ('<span class="kz-k">From Rally</span><h2 data-say>Color the train at home</h2><p data-say>At the Abilene &amp; Smoky Valley Railroad, '
          'you can ride in a vintage coach and watch the Smoky Hill River Valley roll by. Download my Abilene &amp; Smoky Valley Railroad '
          'coloring book to keep exploring at home.</p><div class="kz-rally__b"><a class="kz-btn" href="https://www.rallytakesthetrain.com/s/4ve15rxx83k73ef7qtbetgy88wo5gj" '
          'target="_blank" rel="noopener">Download my coloring book</a><button type="button" class="kz-say"')
assert top.count(kr_old) == 1
top = top.replace(kr_old, kr_new)
assert 'amazon.com' not in top and 'I ride a train in my book' not in top

adult_o = o[o.index(A0):]
gal = between(adult_o, '<section class="rtt-mp-sec rtt-rv" aria-labelledby="photos">', '<aside class="rtt-mp-unique')[:-len('<aside class="rtt-mp-unique')]
nearby = between(adult_o, '<section class="rtt-mp-sec rtt-rv" aria-labelledby="nearby">', '</section>')
more = between(adult_o, '<div class="rtt-route-more">', '</ul></div>')
claim = between(adult_o, '<div class="rtt-post__box rtt-post__box--sky rtt-mp-claim">', '</p></div>')
kidcta = between(adult_o, '<div class="rtt-mp-kidcta">', '</div>')
crumb = between(adult_o, '<nav class="rtt-route-crumb"', '</nav>')
lm = re.search(r'<script type="application/ld\+json">(.*?)</script>', o, re.S)
graph = json.loads(lm.group(1))
xl = o[o.index('<!-- rtt-crosslinks -->'):]

SR = '<span class="rtt-sr"> (opens in a new tab)</span>'
ext = lambda href, label, cls='amx-link': f'<a class="{cls}" href="{href}" target="_blank" rel="noopener">{label}{SR}</a>'
ETIX = 'https://www.etix.com/ticket/p/{}/the-cowtown-santa-express-abilene-abilene-and-smoky-valley-railroad?partner_id=100'
SERIES = 'https://asvrr.org/rides/category/series/2026-the-cowtown-santa-express/abilene-smoky-valley-railroad/'
DINNER = 'https://asvrr.org/rides/category/series/2026-dinner-trains/abilene-smoky-valley-railroad/'
XP = '/christmas-train-rides/kansas/cowtown-santa-express-abilene'
XD = '/christmas-train-rides/kansas/a-taste-of-christmas-with-the-clauses-abilene'
IMG = 'https://asvrr.org/wp-content/uploads/'
def ph(src, w, h, alt, cap):
    return (f'<figure class="amx-ph"><img src="{IMG}{src}" width="{w}" height="{h}" alt="{alt}" loading="lazy" decoding="async">'
            f'<figcaption>{cap} <span>Photo: Abilene &amp; Smoky Valley Railroad</span></figcaption></figure>')

toc = [('christmas', 'Cowtown Santa Express'), ('story', 'The depot that moved for Ike'), ('museum', 'Fred Schmidt Railroad Museum'),
       ('photos', 'Photos'), ('trips', 'Named trains'), ('cars', 'Which car'), ('year', 'The A&amp;SV calendar and ticket alerts'),
       ('kids', 'Little riders, big riders'), ('before', 'Before you drive to Abilene'), ('nearby', 'Nearby'), ('faq', 'Questions riders ask')]
tochtml = '<nav class="rtt-post__toc" aria-label="On this page"><p>On this page</p><ol>' + ''.join(f'<li><a href="#{a}">{b}</a></li>' for a, b in toc) + '</ol></nav>'

# 1. Christmas first
deps = [('Fri', 'December 11', [('4 pm', 63499614)]), ('Sat', 'December 12', [('2 pm', 60876571)]),
        ('Sun', 'December 13', [('2 pm', 45652969), ('4 pm', 36830975)]), ('Fri', 'December 18', [('4 pm', 78922968), ('6 pm', 59894751)]),
        ('Sat', 'December 19', [('2 pm', 40158932), ('4 pm', 31981165), ('6 pm', 92513900)]), ('Sun', 'December 20', [('4 pm', 33339187), ('6 pm', 88326211)]),
        ('Mon', 'December 21', [('2 pm', 89669735), ('4 pm', 41660364), ('6 pm', 65399760)]), ('Tue', 'December 22', [('2 pm', 45488641), ('4 pm', 80813180), ('6 pm', 30798703)]),
        ('Wed', 'December 23', [('2 pm', 40867116), ('4 pm', 45380163), ('6 pm', 69074524)])]
NDEP = sum(len(t) for _, _, t in deps)
rows = ''.join(f'<tr><th scope="row">{d}, {dt}</th><td class="amx-tm">' + ' &middot; '.join(
    f'<a href="{ETIX.format(pk)}" target="_blank" rel="noopener" data-amx-book="santa-{dt.split()[1]}-{t.split()[0]}">{t}<span class="rtt-sr"> tickets (opens in a new tab)</span></a>' for t, pk in ts)
    + '</td></tr>' for d, dt, ts in deps)
christmas = f'''<section class="rtt-mp-sec amx amx-trips" id="christmas" aria-labelledby="amx-xmas-h"><h2 id="amx-xmas-h">Cowtown Santa Express: what is left this December</h2>
<p>Abilene&rsquo;s Christmas train is the railroad&rsquo;s biggest weekend crowd of the year. The railroad&rsquo;s own ticket page says more than four thousand people rode it last season. It leaves from the 1887 Rock Island Depot at the north end of Old Abilene Town, the coaches strung with lights, and Santa works his way through the cars while the hot chocolate and cookies go around.</p>
<ol class="amx-list" role="list"><li class="amx-trip amx-trip--xmas"><div class="amx-trip__n"><b>{NDEP}</b><span>trains left</span></div><div class="amx-trip__b"><h3>The Cowtown Santa Express</h3><p class="amx-trip__k">December 11 to 23, 2026, at 2, 4 or 6 pm from the Abilene depot</p><p>Antique passenger coaches, lit up for the season, with music, cookies, hot chocolate and Santa himself on board. The season opened November 20; from December 21 to 23 three trains run every day, which helps once school is out.</p><p class="amx-trip__fare">The railroad lists seats at $35 to $41, depending on the car ($35.56 to $41.02 on its schedule page once fees are added). In the Eveland Creek car you buy a whole table of four; in the Chicago and Enterprise coaches you buy single seats.</p><div class="amx-trip__act">{ext(SERIES, "All departures on the railroad&rsquo;s site", "amx-btn amx-btn--go")}<a class="amx-link" href="{XP}">Our Cowtown Santa Express ride guide</a></div></div></li>
<li class="amx-trip"><div class="amx-trip__n"><b>2</b><span>hours</span></div><div class="amx-trip__b"><h3>Holiday dinners on the Smoky Valley Limited</h3><p class="amx-trip__k">December 12, 29 and 31, with a stop at the Hoffman Mill in Enterprise</p><p>The grown-up version of a December night out: a two-hour run across the Smoky Hill River Valley with a catered meal. December 12 at 5 pm is Amanda&rsquo;s Bakery and Bistro with beef Wellington and a green Grinch dessert, timed after the Great Plains Theater&rsquo;s final <i>Grinch</i> matinee. December 29 at 5 pm is Schatzi&rsquo;s Schnitzel Haus of Riley. New Year&rsquo;s Eve at 6 pm is Murphy&rsquo;s Kitchen of Herington.</p><p class="amx-trip__fare">$90.49 for the December 12 and 29 dinners and $110.49 for New Year&rsquo;s Eve on the railroad&rsquo;s schedule. Theater and dinner packages for December 12 are sold only by the Great Plains Theater box office, (785) 263-4574, and those guests sit in the Eveland Creek car.</p><div class="amx-trip__act">{ext(DINNER, "Dinner train tickets", "amx-btn")}<a class="amx-link" href="{XD}">Earlier: dinner with the Clauses</a></div></div></li></ol>
<h3 class="amx-h3">Every Santa departure still on sale</h3>
<div class="amx-tbl amx-tbl--times"><table><caption class="rtt-sr">Cowtown Santa Express departures left in December 2026, each linked to its Etix ticket page</caption><thead><tr><th scope="col">Day</th><th scope="col">Departures (tap a time for tickets)</th></tr></thead><tbody>{rows}</tbody></table></div>
<p>Groups of 24 to 160 have a separate option, the Evergreen and Ember Express: $80 a person for a full meal, a glass of sparkling cider or champagne and a two-hour ride in the decorated cars, with Santa available at extra cost. The last two dates this year are Thursday, December 10 and Thursday, December 17, at 1 and 5 pm, catered by Murphy&rsquo;s Kitchen. Groups book by email through groups@asvrr.org.</p>
<p class="amx-note">Departures, prices and menus read from the railroad&rsquo;s own ride and dinner schedule pages on December 8, 2026. Tickets are sold by the railroad through Etix; Rally earns nothing on these links. Earlier this season the railroad also ran A Taste of Christmas with the Clauses, a dinner with Santa and Mrs. Claus on December 5.</p></section>'''

# 2. History
years = [('1860', 'The first train runs on Kansas soil, the start of the story the association set out to tell.'),
         ('1886', 'The Chicago, Rock Island and Pacific races to build its short line from Herington to Salina, laying the track the excursions still use.'),
         ('1888', 'In January the Rock Island lets off its first Abilene-bound passengers at a new wood depot at Fifth and Buckeye, begun the year before.'),
         ('1959', 'The depot rides a giant trailer two and a half blocks east to make room for the Eisenhower Presidential Library campus.'),
         ('1993', 'The Abilene and Smoky Valley Railroad Association is founded as an all-volunteer heritage railroad.'),
         ('2008', 'Volunteers start restoring the depot, which becomes the railroad&rsquo;s operating hub.'),
         ('2009', 'Santa Fe 3415 makes its first run on these rails after 40 years in Eisenhower Park. Co-founder Fred Schmidt dies the same year.'),
         ('2017', 'The Fred Schmidt Railroad Museum opens in the depot&rsquo;s old freight room.'),
         ('2022', 'The Saturday Evening Post&rsquo;s website names the railroad one of America&rsquo;s best steam train rides.'),
         ('2024', 'The Kansas Legislature makes the A&amp;SV the official Kansas Heritage Railroad, and the trains get names: Flint Hills Express and Smoky Valley Limited.')]
yl = ''.join(f'<li><b>{y}</b><span>{t}</span></li>' for y, t in years)
story = f'''<section class="rtt-mp-sec amx" id="story" aria-labelledby="amx-story-h"><h2 id="amx-story-h">The depot that rolled two and a half blocks</h2>
<p>Kansas and its railroads grew up together, and this railroad exists to show how. In 1886 the Rock Island hurried a branch from Herington to Salina through Dickinson County, putting up depots along the way. Abilene&rsquo;s went up from 1887 at the corner of Fifth and Buckeye: a 22 by 110 foot wood frame building by a Clay Center contractor, with an agent&rsquo;s office and ticket window, separate waiting rooms for men and women, and a huge freight room. The original woodwork and the stained glass over the windows and doors are still there.</p>
<p>The Rock Island gave up on depots along that subdivision in the 1950s, and in 1959 the building was in the way of the new Eisenhower Presidential Library and Museum. Workers loaded it on a trailer and moved it two and a half blocks east to the north end of Old Abilene Town. President Eisenhower is buried in the chapel a few feet from where it first stood. The depot is now on the National Register of Historic Places.</p>
{ph("2024/05/ASVRR_3415_Depot_1.jpg", 1200, 800, "Santa Fe steam locomotive 3415 pouring black smoke beside the cream and maroon 1887 Rock Island depot in Abilene", "Santa Fe 3415 at the 1887 Rock Island Depot, where every train boards.")}
<h3 class="amx-h3">Volunteers, a park engine and a state title</h3>
<p>The Abilene and Smoky Valley Railroad Association began in 1993 and is still all volunteer. It calls itself a living history museum: riders can tour the engines, talk with the crew while they work, and hear how the Rock Island and its neighbors were the lifeline of a farm and cattle economy. Since 1993 it has carried close to 310,000 passengers, and it now holds the title of official Kansas Heritage Railroad. Its own history page calls it the state&rsquo;s only steam railroad and its only excursion railroad.</p>
<p>The steam engine is Atchison, Topeka and Santa Fe 3415, a century-old Baldwin &ldquo;Pacific&rdquo; that sat in Abilene&rsquo;s Eisenhower Park for 40 years until volunteers rebuilt it. It first ran here in 2009, has appeared in railroad magazines and the PBS series <i>Tracks Ahead</i>, and the Legislature named it the official Kansas steam locomotive. It is now due for its federally required 15-year overhaul, so it is not pulling trains; the railroad&rsquo;s improvement campaign aims to raise $1 million, about three quarters of it for the locomotive work, and is also matching a Kansas Department of Transportation track grant, roughly $180,000 of the railroad&rsquo;s own share. Until 3415 returns, a diesel pulls the trains.</p>
<ul class="amx-time" role="list">{yl}</ul>
<p>Why the names? President and general manager Ross Boelling has explained that in railroad talk an &ldquo;express&rdquo; makes few or no stops and a &ldquo;limited&rdquo; makes a limited number, and that this line makes exactly one, in Enterprise. Famous trains once crossed the county too: the Rock Island&rsquo;s Rockets, the Missouri Pacific&rsquo;s Colorado Eagle through Herington, Hope and Elmo, and the Union Pacific&rsquo;s Portland Rose through Chapman, Detroit and Abilene.</p></section>'''

museum = f'''<section class="rtt-mp-sec amx" id="museum" aria-labelledby="amx-mus-h"><h2 id="amx-mus-h">A freight room full of Fred Schmidt&rsquo;s railroad</h2>
<p>Come early and walk through the depot&rsquo;s old freight room. It is the Fred Schmidt Railroad Museum, named for the A&amp;SV co-founder, an avid collector who died in 2009 and left his railroad memorabilia to be shown to the public. Volunteers added more artifacts and opened it in 2017. Admission is free; donations are welcome.</p>
<div class="amx-show"><p><b>Two things kids head straight for</b><span>A G-scale model railroad, and a working telegraph that taps out &ldquo;WELCOME TO THE ABILENE AND SMOKY VALLEY RAILROAD&rdquo; in Morse code.</span></p></div>
<p>Outside, look for the depot&rsquo;s stained glass, the Wall of Honor for members inside, and a boxcar painted in Abilene &amp; Smoky Valley colors.</p></section>'''
gal2 = gal.replace('class="rtt-mp-sec rtt-rv" aria-labelledby="photos"', 'class="rtt-mp-sec amx amx-gal" id="photos" aria-labelledby="photos"', 1)
assert gal2 != gal

# 3. Booking
X = lambda m: 60 + m * 105
svg = ('<figure class="amx-prof" aria-labelledby="amx-prof-c"><svg viewBox="0 0 720 200" role="img" aria-labelledby="amx-prof-t amx-prof-d"><title id="amx-prof-t">The line from Abilene to Enterprise</title>'
       '<desc id="amx-prof-d">The track runs about 5.5 miles east from the Rock Island Depot in Abilene, near Key Road, to Enterprise, where the dinner trains stop at the Hoffman Mill. The Smoky Hill River runs alongside. Bars show the one hour Key Road charter turn and the full trip of about two hours.</desc>'
       '<path d="M40 112C150 96 240 128 360 110S560 96 690 116" stroke="#8fb3c9" stroke-width="7" fill="none" opacity=".7"/>'
       f'<path d="M{X(0)} 74H{X(5.5)}" stroke="#231c19" stroke-width="3"/><path d="M{X(0)} 82H{X(5.5)}" stroke="#231c19" stroke-width="3"/>'
       + ''.join(f'<path d="M{X(m/4):.0f} 70v16" stroke="#8a7f75" stroke-width="2"/>' for m in range(0, 23))
       + '<g class="amx-svg-dot">' + ''.join(f'<circle cx="{X(m):.0f}" cy="78" r="{7 if m in (0, 5.5) else 5}"/>' for m in (0, 2.6, 5.5)) + '</g>'
       + '<g class="amx-svg-l">' + f'<text x="{X(0)}" y="50" text-anchor="start">Abilene depot</text><text x="{X(2.6):.0f}" y="36" text-anchor="middle">Key Road</text><text x="{X(5.5):.0f}" y="50" text-anchor="end">Enterprise, Hoffman Mill</text><text x="360" y="134" text-anchor="middle" style="font-size:13px;fill:#4a6a80">Smoky Hill River</text></g>'
       + '<g class="amx-svg-trip">' + f'<path d="M{X(0)} 156H{X(2.6):.0f}" stroke="#1f3326" stroke-width="6"/><text x="{X(2.6)+8:.0f}" y="160">1 hr charter</text>'
       + f'<path d="M{X(0)} 180H{X(5.5):.0f}" stroke="#8c1005" stroke-width="6"/><text x="{X(5.5)-6:.0f}" y="172" text-anchor="end">about 2 hr</text></g>'
       '</svg><figcaption id="amx-prof-c">A sketch, not a survey. The 5.5 mile figure and the 10.5 mile round trip come from tourism listings; the railroad gives trip times.</figcaption></figure>')
trips = f'''<section class="rtt-mp-sec amx amx-trips" id="trips" aria-labelledby="amx-trips-h"><h2 id="amx-trips-h">Named trains on Rock Island rails</h2>
<p>Every train boards at the depot, runs east beside the Smoky Hill River to the neighboring town of Enterprise and comes back. What changes is what happens on board, so the railroad gives each kind of trip its own name, the way the big passenger lines once did.</p>
{svg}
<ol class="amx-list" role="list">
<li class="amx-trip"><div class="amx-trip__n"><b>2</b><span>hours</span></div><div class="amx-trip__b"><h3>Flint Hills Express</h3><p class="amx-trip__k">The summer excursion, May through September</p><p>The plain train ride, with narration about how railroads built Kansas farming and ranching. You ride in antique coaches, among them a wooden coach built for the Missouri-Kansas-Texas in 1902 and a 1946 Chicago and North Western luxury coach, or out in the open-air car with nothing between you and the valley. No 2027 dates were posted on December 8, 2026.</p><div class="amx-trip__act"><button type="button" class="amx-btn" data-amx-alert="flint-hills">Tell me when 2027 dates post</button></div></div></li>
<li class="amx-trip"><div class="amx-trip__n"><b>2</b><span>hours</span></div><div class="amx-trip__b"><h3>Smoky Valley Limited</h3><p class="amx-trip__k">Dinner trains with one stop, at the Hoffman Mill</p><p>Kansas home cooking from area restaurants, served at your seat, with a stop at the Hoffman Mill and General Store in Enterprise. Coffee, tea and water come with the meal; soft drinks, wine and beer are for sale. Caterers have included Amanda&rsquo;s Bakery and Bistro of Abilene, Murphy&rsquo;s Kitchen and Broadway Station of Herington, and Schatzi&rsquo;s Schnitzel Haus of Riley.</p><div class="amx-trip__act">{ext(DINNER, "Dinner dates and seats", "amx-btn amx-btn--go")}</div></div></li>
<li class="amx-trip"><div class="amx-trip__n"><b>1</b><span>hour</span></div><div class="amx-trip__b"><h3>Meadowlark Flyer and charters</h3><p class="amx-trip__k">Schools, reunions, weddings and groups of 20 or more</p><p>The Meadowlark Flyer is the school field trip train. Groups can ride a scheduled train to Enterprise and back (about 2 to 2&#189; hours, plus half an hour or more for a Hoffman Mill tour) or take a shorter run out to Key Road and back, about an hour. Meals run roughly $15 to $50 a plate, and you can charter one car or the whole train.</p><div class="amx-trip__act">{ext("https://asvrr.org/charters/", "Group request form", "amx-btn")}</div></div></li>
</ol>
{ph("2024/05/ASVRR_3415_Sunset_1.jpg", 1200, 800, "A steam train with a yellow caboose and red coaches crossing open Kansas farmland under an orange sunset", "Crossing the Smoky Hill River Valley at sunset.")}
<p class="amx-note">Trip times, caterers, prices and group options from the railroad&rsquo;s own history, schedule and charter pages, checked December 8, 2026.</p></section>'''

cars_list = [('Eveland Creek', 'Seats 56, sold by the table of four', 'The table car. On the Santa trains you buy a whole table, so it suits a family of four; groups can take half of it (24 or 32 seats) or all of it.', 56),
             ('Chicago', 'Seats 56, single seats', 'A named coach you can charter whole. On the Santa trains seats are sold one by one.', 56),
             ('Enterprise', 'Seats 48, single seats', 'Named for the town at the end of the line, and also chartered whole for parties.', 48),
             ('Open-air gondola', 'Seats 48', 'Open sides and the best breeze in summer, a kid favorite on warm days.', 48)]
cx, cg, labels = 112, ['<rect x="8" y="30" width="96" height="38" rx="5" fill="#8c1005"/><rect x="62" y="16" width="34" height="16" fill="#8c1005"/><circle cx="30" cy="72" r="7" fill="#231c19"/><circle cx="84" cy="72" r="7" fill="#231c19"/>'], []
for n, k, d, seats in cars_list:
    w = 40 + seats * 2.2
    g = n.startswith('Open')
    cg.append(f'<path d="M{cx-8} 52h8" stroke="#231c19" stroke-width="2"/><rect x="{cx}" y="{42 if g else 30}" width="{w:.0f}" height="{26 if g else 38}" rx="4" fill="{"#b8862a" if g else "#e6dcc8"}" stroke="#231c19" stroke-width="2"/><circle cx="{cx+12}" cy="72" r="5" fill="#231c19"/><circle cx="{cx+w-12:.0f}" cy="72" r="5" fill="#231c19"/>')
    labels.append(f'<text x="{cx + w/2:.0f}" y="{92 if len(labels) % 2 == 0 else 106}" text-anchor="middle">{n.replace("Open-air gondola", "Gondola")}</text>')
    cx += w + 8
consist = f'<svg class="amx-consist" viewBox="0 0 {cx:.0f} 112" role="img" aria-label="A diesel followed by the Eveland Creek, Chicago and Enterprise coaches and the open-air gondola, each drawn to the length of its seating">' + ''.join(cg) + '<g class="amx-svg-l">' + ''.join(labels) + '</g></svg>'
roster = ''.join(f'<div><dt><b>{n}</b><span>{k}</span></dt><dd>{d}</dd></div>' for n, k, d, s in cars_list)
cars = f'''<section class="rtt-mp-sec amx amx-cars" id="cars" aria-labelledby="amx-cars-h"><h2 id="amx-cars-h">Which car: Eveland Creek, Chicago, Enterprise or the gondola</h2>
<p>The seat counts below are the ones the railroad gives on its group form, and each car is drawn to that size. Which cars run depends on the trip; the Santa trains sell seats in the Eveland Creek, Chicago and Enterprise cars.</p>
{consist}
<dl class="amx-roster">{roster}</dl>
<p>The railroad has not posted accessibility details for the coaches online, so if anyone in your group uses a wheelchair or cannot manage steps, call the depot at (785) 263-1077 before you book.</p></section>'''

cal = [('May to September', 'Flint Hills Express excursions to Enterprise and back, in the antique coaches or the open-air car'),
       ('Late October', 'The Pumpkin Harvest Express: a pumpkin patch stop where every child picks a pumpkin and gets a trick-or-treat bag. Some years it has run as PEANUTS&trade; The Great Pumpkin Patch Express, with a reading of <i>It&rsquo;s the Great Pumpkin, Charlie Brown</i> and trick or treating and a costume contest in Old Abilene Town'),
       ('November and December', 'The Cowtown Santa Express from November 20 to December 23, and the Evergreen and Ember Express for groups'),
       ('Fall to New Year&rsquo;s Eve', 'Smoky Valley Limited dinner trains on select dates'),
       ('All year, by request', 'Meadowlark Flyer school trips and private charters')]
opts = [('flint-hills', 'Flint Hills Express 2027', True), ('pumpkin', 'Pumpkin Harvest Express', False), ('santa-2027', 'Cowtown Santa Express 2027', True), ('dinner', 'Dinner trains', False), ('steam', 'Santa Fe 3415 back in steam', False)]
year = f'''<section class="rtt-mp-sec amx amx-year" id="year" aria-labelledby="amx-year-h"><h2 id="amx-year-h">The A&amp;SV calendar</h2>
<p>The railroad sells each season as it comes, and after the New Year&rsquo;s Eve dinner its schedule was empty on December 8, 2026. This is how a usual year runs.</p>
<ul class="amx-cal" role="list">{''.join(f'<li><b>{a}</b><span>{b}</span></li>' for a, b in cal)}</ul>
{ph("2025/06/IMG_9046-Oct-22-Great-Pumpkin-Express-exit-Abilene-1-scaled.jpg", 2560, 1440, "Families carrying pumpkins away from the boarding platform and red coaches after a Great Pumpkin Express ride in Abilene", "Pumpkin train riders heading home from the depot platform.")}
<form class="amx-alert" id="ticket-alerts" novalidate aria-labelledby="amx-alert-h"><h3 id="amx-alert-h">Hear when Abilene posts the next season</h3><p>Pick the trains you care about. When the railroad opens dates, we send one email.</p>
<fieldset><legend class="rtt-sr">Trains to hear about</legend>{''.join(f'<label><input type="checkbox" name="s" value="{v}"{" checked" if c else ""}><span>{l}</span></label>' for v, l, c in opts)}</fieldset>
<div class="amx-alert__row"><label class="rtt-sr" for="amx-email">Your email</label><input id="amx-email" type="email" autocomplete="email" inputmode="email" placeholder="you@example.com" required><button type="submit" class="amx-btn amx-btn--go"><span>Send me the dates</span></button></div><p class="amx-alert__err" role="alert"></p><p class="amx-alert__fine">From Rally Takes the Train, a family train guide, not from the railroad. Unsubscribe any time with one click. <a href="/privacy">Privacy policy</a></p><p class="amx-alert__ok" role="status" hidden></p></form></section>'''

# 4. Kids, before you go
kids = '''<section class="rtt-mp-sec amx" id="kids" aria-labelledby="amx-kids-h"><h2 id="amx-kids-h">Little riders, big riders</h2>
<ul class="amx-age" role="list"><li><b>Under 5</b><span>The holiday trains: Santa in December, the pumpkin patch in October. Bring a snack and a small toy for the ride, and come early for the telegraph and model railroad in the depot.</span></li><li><b>5 to 9</b><span>The Flint Hills Express in the open-air car on a warm day, with the river and the fields right beside you.</span></li><li><b>10 and up</b><span>Ask the crew about the engines; touring them and watching the crew work is part of the living history idea. Steam fans can follow the 3415 campaign for its return.</span></li></ul>
<p>The Santa train is built for families: lights, music, cocoa and a visit with Santa in your car. Dinner trains are sit-down meals and suit older kids better. For classes, the Meadowlark Flyer turns the trip into a lesson on how railroads built Kansas and the country.</p></section>'''

MAP = 'https://www.google.com/maps/search/?api=1&amp;query=Abilene%20%26%20Smoky%20Valley%20Railroad%2C%20200%20SE%205th%20St%2C%20Abilene%2C%20KS%2067410'
before = f'''<section class="rtt-mp-sec amx" id="before" aria-labelledby="amx-before-h"><h2 id="amx-before-h">Before you drive to Abilene</h2>
<div class="amx-depots"><div><h3>1887 Rock Island Depot</h3><p>200 SE 5th Street, Abilene, KS 67410, at the north end of Old Abilene Town and a short walk from the Eisenhower Presidential Library. Tickets, the gift shop and the free museum are all here. Mail goes to PO Box 744, Abilene, KS 67410-0744.</p>{ext(MAP, "Directions")}</div><div><h3>Call or write</h3><p>Depot (785) 263-1077 for reservations during depot hours. Outside them, the ticket line is 1-800-514-3849 or (919) 653-0444, Monday to Saturday 8 am to 7 pm and Sunday 11 am to 7 pm Central. Email info@asvrr.org; groups and schools groups@asvrr.org; volunteers volmgr@asvrr.org.</p></div></div>
<ul class="amx-dos" role="list"><li><b>Depot hours.</b> May to August, Wednesday to Friday 8 am to 4 pm, Saturday 8 am to 9 pm and Sunday noon to 6 pm, Central Time. The rest of the year they follow the train schedule.</li><li><b>Book ahead for December.</b> Holiday trains run at set times and the tables in Eveland Creek go first.</li><li><b>Members get first dibs.</b> Association members get pre-sale access for special events and gift shop discounts.</li><li><b>Make a day of it.</b> The Eisenhower Presidential Library and Museum and Old Abilene Town are next door.</li><li><b>Ask before you go</b> about strollers and wheelchairs; the railroad does not post those policies online.</li></ul>
<h3 class="amx-h3">Members, volunteers and gifts</h3>
<p>The nonprofit Abilene and Smoky Valley Railroad Association runs everything. Memberships start at the Dispatcher level, $52.75 a year, and climb to Trainmaster, with a quarterly newsletter, gift shop certificates and, at higher levels, excursion and dinner train tickets. Volunteers train for two kinds of work, train service (track, equipment, conductor, brakeman, fireman, engineer) and guest service (tickets, hosting, meals, museum docents, the Hoffman Mill store). Most jobs need you to be 18, some are open at 16 and 17, and no railroad experience is needed. The railroad also sells gift certificates and takes tax-deductible gifts toward 3415 and its track.</p></section>'''

share = f'''<aside class="amx amx-share" aria-labelledby="amx-share-h" data-ke-skip><img src="{IMG}2024/05/ASVRR_3415_Horses_1.jpg" alt="" width="1200" height="800" loading="lazy" decoding="async"><div><h2 id="amx-share-h">Riding with cousins or grandparents?</h2><p>Send them the Santa times, the cars and where to park in one link.</p><div class="amx-share__b"><button type="button" class="amx-btn amx-btn--go" data-amx-share="native" hidden>Share</button><button type="button" class="amx-btn" data-amx-share="copy">Copy link</button>{''.join(f'<a class="amx-chip" data-amx-share="{k}" data-ke-skip data-no-rbo{"" if k in ("sms","email") else " target=\"_blank\" rel=\"noopener\""} href="#">{l}</a>' for k, l in [("sms","Text"),("whatsapp","WhatsApp"),("facebook","Facebook"),("pinterest","Pinterest"),("email","Email"),("x","X"),("threads","Threads"),("bluesky","Bluesky"),("reddit","Reddit")])}</div></div></aside>'''

srcs = [('https://asvrr.org/', 'Abilene &amp; Smoky Valley Railroad official website'), (SERIES, '2026 Cowtown Santa Express departures'),
        ('https://asvrr.org/dinner-trains-schedule/', 'Dinner and holiday train schedule'), ('https://asvrr.org/specialtrains/', 'Special trains and events'),
        ('https://asvrr.org/history/', 'Our history'), ('https://asvrr.org/abilene-depot/', '1887 Rock Island Depot'), ('https://asvrr.org/charters/', 'Charters and groups'),
        ('https://asvrr.org/improvement-campaign/', 'Santa Fe 3415 improvement campaign'), ('https://asvrr.org/volunteer/', 'Volunteer'), ('https://asvrr.org/contact-us/', 'Contact and depot hours'),
        ('https://www.facebook.com/ASVRR1/', 'Abilene &amp; Smoky Valley Railroad on Facebook'),
        ('https://www.tripadvisor.com/Attraction_Review-g29386-d6698138-Reviews-Abilene_Smoky_Valley_Railroad-Abilene_Kansas.html', 'Abilene &amp; Smoky Valley Railroad on Tripadvisor')]
sources = ('<details class="rtt-post__box rtt-mu-src"><summary class="rtt-post__box-k">Sources</summary><ul>' + ''.join(f'<li><a href="{u}" target="_blank" rel="noopener">{t}{SR}</a></li>' for u, t in srcs)
           + '</ul><p>Trains, times, prices, hours and history checked December 8, 2026 on the railroad&rsquo;s own pages. Photos in this guide are the railroad&rsquo;s own, used with credit. The page was reviewed and approved by the railroad on October 26, 2026; anything newer since then comes from its website.</p></details>')

faqs = [
 ('Does the Abilene and Smoky Valley Railroad have a Christmas train?', f'Yes, the Cowtown Santa Express. Antique coaches lit for the holidays leave the Abilene depot with cookies, hot chocolate, music and Santa on board. In 2026 it runs from November 20 to December 23; on December 8 there were {NDEP} departures left, at 2, 4 or 6 pm between December 11 and 23.'),
 ('What times does the Cowtown Santa Express leave?', 'For the rest of 2026: December 11 at 4 pm, December 12 at 2 pm, December 13 at 2 and 4 pm, December 18 at 4 and 6 pm, December 19 at 2, 4 and 6 pm, December 20 at 4 and 6 pm, and December 21, 22 and 23 at 2, 4 and 6 pm.'),
 ('How much are Cowtown Santa Express tickets?', 'The railroad lists $35 to $41 depending on the car, shown as $35.56 to $41.02 on its schedule with fees. Eveland Creek tickets are sold as a table of four; Chicago and Enterprise seats are sold one at a time.'),
 ('How do I buy Abilene and Smoky Valley Railroad tickets?', 'Online at asvrr.org, where each ride links to its Etix ticket page, or by phone at the depot, (785) 263-1077, during depot hours. Outside those hours call 1-800-514-3849 or (919) 653-0444, Monday to Saturday 8 am to 7 pm and Sunday 11 am to 7 pm Central. Gift certificates are sold on the website too.'),
 ('Are there discounts or a discount code?', 'The railroad does not publish discount codes. Membership is the way to save: members get pre-sale access to special events and gift shop discounts, and higher levels include excursion and dinner train tickets. Groups of 20 or more can ask about group rates at (785) 263-1077.'),
 ('Where does the train go and how long is the ride?', 'From the 1887 Rock Island Depot at 200 SE 5th Street in Abilene east through the Smoky Hill River Valley to Enterprise and back, on track the Rock Island built in 1886. The full round trip takes about two hours; tourism listings put it at about 10.5 miles on 5.5 miles of track. Charters can also take a one hour run to Key Road and back.'),
 ('When does the Flint Hills Express run?', 'The Flint Hills Express is the summer excursion, May through September. On December 8, 2026 the railroad had not yet posted 2027 dates or fares, so check asvrr.org in spring.'),
 ('Is it a steam train?', 'Not right now. The railroad&rsquo;s steam engine, Santa Fe 3415, is due for its federally required 15-year overhaul and the railroad is raising money to return it to service, so trains are pulled by diesel. The 3415 first ran here in 2009 and is the official Kansas steam locomotive.'),
 ('Does the railroad run dinner trains?', 'Yes, the Smoky Valley Limited, a two-hour trip with a catered meal and a stop at the Hoffman Mill and General Store in Enterprise. December 2026 dinners: December 12 at 5 pm with Amanda&rsquo;s Bakery and Bistro, December 29 at 5 pm with Schatzi&rsquo;s Schnitzel Haus ($90.49 each), and New Year&rsquo;s Eve at 6 pm with Murphy&rsquo;s Kitchen ($110.49).'),
 ('What is the Pumpkin Harvest Express?', 'The railroad&rsquo;s October family train. It rides through the Smoky Valley countryside to a pumpkin patch, where each child picks a pumpkin and gets a trick-or-treat bag. In 2026 it ran October 24 to 31 at $35 to $41.'),
 ('Is there a museum at the Abilene depot?', 'Yes. The Fred Schmidt Railroad Museum fills the depot&rsquo;s old freight room, with a G-scale model railroad and a working telegraph that taps out a welcome in Morse code. It opened in 2017 and admission is free.'),
 ('What are the depot hours?', 'From May to August the depot is open Wednesday to Friday 8 am to 4 pm, Saturday 8 am to 9 pm and Sunday noon to 6 pm, Central Time. Off season, hours follow the train and event schedule.'),
 ('Can I charter a train or book a school trip?', 'Yes. Weddings, receptions, reunions, birthdays, church groups and office parties are all welcome. Groups of 20 or more can book seats on a scheduled train, charter a car (Eveland Creek, Chicago, Enterprise or the open-air gondola) or the whole train, and add a meal. School trips ride the Meadowlark Flyer. Email groups@asvrr.org or call (785) 263-1077.'),
 ('Is the train good for toddlers?', 'Yes, especially the Santa and pumpkin trains, which are made for young families. The full trip is about two hours, so bring snacks and something to do. The railroad does not post stroller or wheelchair policies online; call (785) 263-1077 to ask.'),
 ('Why did the Abilene depot move?', 'It first stood at Fifth and Buckeye, across from today&rsquo;s Greyhound Hall of Fame. In 1959 it was moved two and a half blocks east on a trailer to make room for the Eisenhower Presidential Library campus, and it now sits at the north end of Old Abilene Town. It is on the National Register of Historic Places.'),
 ('How can I volunteer or join?', 'Fill out the volunteer application on asvrr.org or email volmgr@asvrr.org. Training is provided, most roles need you to be 18 and some are open at 16 and 17. Memberships start at the Dispatcher level, $52.75 a year.'),
 ('Where can I see photos of the Abilene and Smoky Valley Railroad?', 'In the gallery on this page, on the railroad&rsquo;s website, and on its Facebook page, followed by more than 15,000 people, where it posts trains, the 3415 and seasonal events. Visitors also share photos on its Tripadvisor listing.'),
 ('What train museums are near Abilene?', 'Santa Fe engine 1880 in Newton&rsquo;s Military Park is about 60 miles away, the Emporia historic railroad collection about 66 miles, the Kansas Museum of History in Topeka about 83 miles, and Wichita&rsquo;s Great Plains Transportation Museum about 85 miles. The nearby list on this page has more.')]
faqhtml = f'<h2 id="faq">Abilene &amp; Smoky Valley Railroad: <em>{len(faqs)} questions riders ask</em></h2><div class="rtt-post__faq">' + ''.join(f'<details id="faq-{i+1}"><summary>{q}</summary><p>{a}</p></details>' for i, (q, a) in enumerate(faqs)) + '</div>'

# JSON-LD
txt = lambda x: H.unescape(re.sub(r'<[^>]+>', '', x))
B = 'https://www.rallytakesthetrain.com/museums/' + SLUG
g = [n for n in graph['@graph'] if n.get('@type') != 'Event']
for n in g:
    if n.get('@type') == 'FAQPage':
        n['mainEntity'] = [{"@type": "Question", "name": txt(q), "acceptedAnswer": {"@type": "Answer", "text": txt(a)}} for q, a in faqs]
    if n.get('@id') == B + '#museum':
        n.pop('event', None)
        n['openingHoursSpecification'] = [{"@type": "OpeningHoursSpecification", "dayOfWeek": d, "opens": a, "closes": c, "validFrom": "2026-05-01", "validThrough": "2026-08-31"} for d, a, c in
                                          [(["Wednesday", "Thursday", "Friday"], "08:00", "16:00"), (["Saturday"], "08:00", "21:00"), (["Sunday"], "12:00", "18:00")]]
        n['priceRange'] = '$35 to $110'
        n['description'] = 'The official Kansas Heritage Railroad: a volunteer-run living history museum that carries riders from the 1887 Rock Island Depot in Abilene to Enterprise on 1886 Rock Island track, with the free Fred Schmidt Railroad Museum in the depot.'
        n['additionalProperty'] = [{"@type": "PropertyValue", "name": "Depot hours", "value": "May to August: Wed to Fri 8 am to 4 pm, Sat 8 am to 9 pm, Sun noon to 6 pm Central; off season by train schedule"},
                                   {"@type": "PropertyValue", "name": "Cowtown Santa Express fare", "value": "$35 to $41 by car (December 2026)"},
                                   {"@type": "PropertyValue", "name": "Dinner train fare", "value": "$90.49 to $110.49 (December 2026)"},
                                   {"@type": "PropertyValue", "name": "Fred Schmidt Railroad Museum admission", "value": "Free, donations welcome"}]
        n['image'] = [IMG + '2026/11/Living-History-and-Learning-1.jpg', IMG + '2024/05/ASVRR_3415_Depot_1.jpg'] + [x for x in n.get('image', []) if 'rallytakesthetrain' in x]
    if n.get('@type') in ('WebPage', 'BlogPosting'):
        n['dateModified'] = '2026-12-08'
op = {"@id": B + '#operator'}
g.append({"@type": "TouristTrip", "@id": B + '#trip-santa', "name": "Cowtown Santa Express", "description": "Holiday-lit antique coaches from the 1887 Rock Island Depot in Abilene with Santa, cookies, hot chocolate and music.", "provider": op,
          "touristType": "Families with children", "itinerary": {"@type": "Place", "name": "1887 Rock Island Depot, Abilene, Kansas"},
          "offers": {"@type": "AggregateOffer", "lowPrice": 35, "highPrice": 41, "priceCurrency": "USD", "url": SERIES, "availability": "https://schema.org/InStock", "validThrough": "2026-12-23"}})
g.append({"@type": "TouristTrip", "@id": B + '#trip-dinner', "name": "Smoky Valley Limited dinner train", "description": "Two-hour dinner train from Abilene to Enterprise with a catered meal and a stop at the Hoffman Mill and General Store.", "provider": op,
          "offers": {"@type": "AggregateOffer", "lowPrice": 90.49, "highPrice": 110.49, "priceCurrency": "USD", "url": DINNER}})
g.append({"@type": "TouristTrip", "@id": B + '#trip-flint-hills', "name": "Flint Hills Express", "description": "Summer excursion, May through September, about two hours round trip from Abilene to Enterprise in antique coaches or an open-air car.", "provider": op})
graph['@graph'] = g
assert not any(n.get('@type') == 'Event' for n in g)
ld = '<script type="application/ld+json">' + json.dumps(graph, ensure_ascii=False).replace('</', '<\\/') + '</script>'

css = am[am.find('<link rel="preconnect"'):am.find('<script id="amx-js"')]
css = css[:css.find('<style id="amx-repair-css"')] if '<style id="amx-repair-css"' in css else css
extra = '''<style id="amx-css-asv">
.rtt-post.rtt-post .amx ul.amx-time{list-style:none!important;margin:18px 0 8px!important;padding:0!important;border-left:4px solid var(--red)}
.rtt-post.rtt-post .amx .amx-time>li{display:grid;grid-template-columns:74px minmax(0,1fr);gap:0 14px;margin:0!important;padding:9px 0 9px 16px!important;border-bottom:1px solid var(--rule)}
.rtt-post.rtt-post .amx .amx-time>li::before,.rtt-post.rtt-post .amx .amx-time>li::marker{content:none!important;display:none!important}
.amx-time b{font:800 24px/1 "Archivo",sans-serif;font-stretch:66%;color:var(--red);font-variant-numeric:tabular-nums}
.amx-time span{font-size:15.5px;line-height:1.5}
.amx-tbl--times td.amx-tm{font:700 15px/1.6 "Nunito",sans-serif!important;white-space:normal!important}
.amx-tbl--times td.amx-tm a{color:var(--red)!important;text-decoration:underline;text-underline-offset:3px}
.amx-tbl--times table{min-width:0}
.rtt-post.rtt-post .amx a:not(.amx-btn):not(.amx-chip):not(.amx-link):not(.rtt-post__btn){color:var(--red)}
.rtt-post.rtt-post .amx-gal .rtt-gal a,.rtt-post.rtt-post .amx-gal .rtt-gal img{border-radius:3px}
.rtt-post.rtt-post section.amx>h2 em{font-style:normal}
.amx-page .rtt-mp-kidcta{margin:18px 0 6px}
.amx-prof svg text{font:700 13px "Nunito",sans-serif}
</style>'''
js = am[am.find('<script id="amx-js"'):am.find('</script>', am.find('<script id="amx-js"')) + 9]
reps = [('NAMES={"fall":"Fall foliage trains","van-buren-winslow":"Van Buren to Winslow","springdale-van-buren":"Springdale to Van Buren","spring":"Spring trains and holidays","holiday-express":"Holiday Express 2027"}',
         'NAMES={"flint-hills":"Flint Hills Express 2027","pumpkin":"Pumpkin Harvest Express","santa-2027":"Cowtown Santa Express 2027","dinner":"Smoky Valley Limited dinner trains","steam":"Santa Fe 3415 back in steam"}'),
        ('U="https://www.rallytakesthetrain.com/museums/arkansas-and-missouri-railroad-springdale",T="Arkansas & Missouri Railroad: train rides from Springdale and Van Buren, cars and fares"',
         'U="' + B + '",T="Abilene & Smoky Valley Railroad: Cowtown Santa Express times, dinner trains and the 1887 depot"'),
        ('museum:"arkansas-missouri"', 'museum:"abilene-smoky-valley"'), ('item_id:"arkansas-missouri"', 'item_id:"abilene-smoky-valley"'),
        ('city:"Springdale"', 'city:"Abilene"'), ('state:"Arkansas"', 'state:"Kansas"'), ('b.set("city","Springdale")', 'b.set("city","Abilene")'),
        ('"gate_version","amx-1"', '"gate_version","amx-asvrr-1"'), ('"ride_id","ar-springdale"', '"ride_id","ks-abilene"'), ('ride:"ar-springdale"', 'ride:"ks-abilene"'),
        ('"railroad","Arkansas & Missouri Railroad"', '"railroad","Abilene & Smoky Valley Railroad"'), ('b.set("town","Springdale");b.set("state","Arkansas")', 'b.set("town","Abilene");b.set("state","Kansas")'),
        ('"Pick at least one trip."', '"Choose at least one train."'), ('"The trips, cars and fares for the A&M train: "', '"Santa train times, dinner trains and the old depot in Abilene: "')]
for a, b in reps:
    assert a in js, a
    js = js.replace(a, b)
assert 'Springdale' not in js and 'Arkansas' not in js and 'amx-1"' not in js

adult = ('<div class="rtt-post rtt-mu-page rtt-mp amx-page rtt-mp-adult">' + tochtml + kidcta + christmas + story + museum + gal2 + trips + cars + year
         + kids + before + nearby + share + more + claim + sources + faqhtml + crumb + '\n</div>\n' + ld + css + extra + js + '\n' + xl)
body = top + adult
for bad in ['rtt-s1', 'rtt-look-inside', 'rtt-mp-rally', 'amazon.com/dp', 'rtt-free', '—', '–', 'magical']:
    assert bad not in body.replace(ld, ''), bad
open(W + 'new.html', 'w').write(body)
print('ok', len(body), 'faqs', len(faqs), 'deps', NDEP)
