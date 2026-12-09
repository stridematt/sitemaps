#!/usr/bin/env python3
"""Strasburg Rail Road museum page: A&M (amx) design, Christmas first, RULE ZERO (no Rally book ads)."""
import re, json, html as H
SLUG = 'strasburg-rail-road-pennsylvania'
W = '/home/claude/museum-work/' + SLUG + '/'
P = 'https://www.rallytakesthetrain.com/museums/' + SLUG
o = open(W + 'orig.html').read()
am = open(W + 'am.html').read()
def cut(a, b, start=0):
    i = o.index(a, start); j = o.index(b, i) + len(b); return o[i:j]

# ---- top panel kept (crumb, glance, contact, passport), dated facts refreshed ----
top = o[:o.index('<!-- /rtt-post: flip book sits outside the article styles -->')]
R = [('Updated October 19, 2026 &middot; 13 min read', 'Updated December 8, 2026 &middot; 14 min read'),
 ('<dd>Train times vary by date; check the Train Schedule and Book Tickets page</dd>', '<dd>Train times vary by date; the Etix calendar on the railroad&rsquo;s Train Schedule and Book Tickets page shows each day&rsquo;s departures. Board 10 to 15 minutes before your train.</dd>'),
 ('<dd>Ticket prices vary by date and seat class (Coach, Open Air, First Class, Dining); see the website</dd>', '<dd>Daily Excursion Train listed at $32.40 for ages 12 and up and $26.62 for ages 2 to 11; Christmas trains from $31.80 for a child; under 2 free on a lap (checked December 8, 2026)</dd>'),
 ('Hours and prices as the museum posts them, checked October 19, 2026. Confirm before you go.', 'Fares and dates from the railroad&rsquo;s own ride pages, checked December 8, 2026. Confirm before you go.')]
for a, b in R:
    assert top.count(a) == 1, a; top = top.replace(a, b)
old_lede = re.search(r'<p class="rtt-post__lede">[\s\S]*?</p>', top).group(0)
top = top.replace(old_lede, '<p class="rtt-post__lede">The Strasburg Rail Road, chartered in 1832 and still running the same 4.5 miles of Lancaster County track, spends December sending three different steam-hauled Christmas trains from East Strasburg to Paradise and back: a busy daytime Santa train with carolers and brass, a calm sensory-friendly weeknight Santa train, and an evening storytelling train with milk and cookies.</p>')

nearby = cut('<section class="rtt-mp-sec rtt-rv" aria-labelledby="nearby">', '</section>')
more = cut('<div class="rtt-route-more">', '</ul></div>')
claim = cut('<div class="rtt-post__box rtt-post__box--sky rtt-mp-claim">', '</div>')
xl = o[o.index('<!-- rtt-crosslinks -->'):]
ld_s = o.index('<script type="application/ld+json">'); ld_e = o.index('</script>', ld_s)
graph = json.loads(o[ld_s + 35:ld_e])
crumb = cut('<nav class="rtt-route-crumb"', '</nav>')
for bad in ('amazon.com', 'barnesandnoble', 'coloring'):
    assert bad not in (more + claim + nearby + xl + top).lower(), bad

amx_fonts = am[am.index('<link rel="preconnect" href="https://fonts.googleapis.com">'):am.index('<style id="amx-css">')]
amx_css = am[am.index('<style id="amx-css">'):am.index('</style>', am.index('<style id="amx-css">')) + 8]

NT = '<span class="rtt-sr"> (opens in a new tab)</span>'
EXT = ' target="_blank" rel="noopener"'
def ext(href, text, cls='amx-link', extra=''):
    c = f' class="{cls}"' if cls else ''
    return f'<a{c} href="{href}"{EXT}{extra}>{text}{NT}</a>'
EX = 'https://www.etix.com/ticket/e/'
ETIX = {'spe': EX + '1058431/2026-santas-paradise-express-ronks-strasburg-rail-road?partner_id=100',
        'scl': EX + '1058513/2026-santa-claus-limited-ronks-strasburg-rail-road?partner_id=100',
        'nbc': EX + '1058534/2026-night-before-christmas-ronks-strasburg-rail-road?partner_id=100',
        'club': EX + '1061733/2026-the-christmas-club-car-charter-ronks-strasburg-rail-road?partner_id=100',
        'nbclub': EX + '1061817/2026-night-before-christmasthe-christmas-club-car-charter-ronks-strasburg-rail-road?partner_id=100',
        'daily': EX + '1057021/2026-regular-excursion-train-ronks-strasburg-rail-road?partner_id=100',
        'cal': 'https://www.etix.com/ticket/o/193920/strasburg-rail-road-company'}
def book(key, text, cls='amx-btn amx-btn--go', aria=''):
    a = f' aria-label="{aria}"' if aria else ''
    return f'<a class="{cls}" href="{ETIX[key].replace("&", "&amp;")}"{EXT} data-amx-book="{key}"{a}>{text}{NT if cls != "amx-chip" else ""}</a>'
WP = 'https://strasburgrailroad.com/wp-content/uploads/'
def img(src, alt, w, h, cap):
    return f'<figure class="amx-ph"><img src="{WP}{src}" alt="{alt}" width="{w}" height="{h}" loading="lazy" decoding="async"><figcaption>{cap} <span>Photo: Strasburg Rail Road</span></figcaption></figure>'

# remaining 2026 Christmas dates (from the railroad's event pages; today is Tue Dec 8)
SPE = [('2026-12-12', 'Sat 12'), ('2026-12-13', 'Sun 13'), ('2026-12-19', 'Sat 19'), ('2026-12-20', 'Sun 20'), ('2026-12-21', 'Mon 21'), ('2026-12-22', 'Tue 22'), ('2026-12-23', 'Wed 23'), ('2026-12-24', 'Thu 24')]
SCL = [('2026-12-09', 'Wed 9', '4, 5, 6, 7 pm'), ('2026-12-10', 'Thu 10', '4, 5, 6, 7 pm'), ('2026-12-11', 'Fri 11', '4, 5, 6 pm'), ('2026-12-16', 'Wed 16', '4, 5, 6, 7 pm'), ('2026-12-17', 'Thu 17', '4, 5, 6, 7 pm'), ('2026-12-18', 'Fri 18', '4, 5, 6 pm')]
NBC = [('2026-12-11', 'Fri 11'), ('2026-12-12', 'Sat 12'), ('2026-12-13', 'Sun 13'), ('2026-12-18', 'Fri 18'), ('2026-12-19', 'Sat 19'), ('2026-12-20', 'Sun 20'), ('2026-12-21', 'Mon 21'), ('2026-12-22', 'Tue 22'), ('2026-12-23', 'Wed 23')]
def chips(rows, key, label):
    out = f'<p class="stb-days"><b>December</b>'
    for r in rows:
        t = r[1] + (f' <small>{r[2]}</small>' if len(r) > 2 else '')
        a = book(key, t, 'amx-chip', f'{label}, December {r[1].split()[1]} (opens in a new tab)')
        out += a.replace('<a class="amx-chip"', f'<a class="amx-chip" data-stb-d="{r[0]}T23:00"', 1)
    return out + '</p>'
RIDE = '/christmas-train-rides/pennsylvania/christmas-trains-strasburg'

toc = '''<nav class="rtt-post__toc" aria-label="On this page"><p>On this page</p><ol><li><a href="#christmas">The three Christmas trains</a></li><li><a href="#private">Private Christmas cars</a></li><li><a href="#story">The Methuselah of railroads</a></li><li><a href="#roster">Steam engines and cars</a></li><li><a href="#trips">Rides the rest of the year</a></li><li><a href="#year">Seasons and ticket alerts</a></li><li><a href="#kids">Choosing by age</a></li><li><a href="#before">Station basics</a></li><li><a href="#nearby">Other train stops nearby</a></li><li><a href="#faq">Questions families ask</a></li></ol></nav>'''

xmas = f'''<section class="rtt-mp-sec amx amx-trips" id="christmas" aria-labelledby="stb-xmas-h"><h2 id="stb-xmas-h">Three ways to ride with Santa at Strasburg</h2>
<p>Santa has climbed aboard Strasburg&rsquo;s trains every November and December since 1959, the first holiday season after rail fans bought the line. All three Christmas trains make the same 45-minute steam round trip to Paradise and back, so the decision is really about mood: a crowded, cheerful daytime train with music, a hushed weeknight train for kids who find noise hard, or an after-dark ride built around a bedtime poem.</p>
<ol class="amx-list" role="list">
<li class="amx-trip amx-trip--xmas" id="ev-spe"><div class="amx-trip__n"><b>30</b><span>minutes apart</span></div><div class="amx-trip__b"><h3>Santa&rsquo;s Paradise Express</h3><p class="amx-trip__k">Weekends November 21 to December 20, Friday November 27, and every day December 21 to 24, 2026. Trains leave every half hour through the day.</p><p>The railroad&rsquo;s liveliest Christmas train. Santa stops at every family to hear wishes and pose for a photo, carolers and brass players work through each car, and Santa&rsquo;s helpers hand every family a gift from the North Pole. On weekends through December 20 the Town Square Stage runs free shows from 9:30 am to 4:30 pm (<i>A Very Durante Christmas</i> and <i>Jump, Jive, and Jingle</i> take turns), and children can write and mail a letter to Santa at Lefever Hall.</p><p class="amx-trip__fare">Listed at $47.70 for ages 12 and up and $37.10 for ages 2 to 11; under 2 free on a lap. Pick Coach, First Class (cookie and hot chocolate for everyone) or the Dining Car with a meal; First Class and Dining guests bring photo ID to check in.</p>{chips(SPE, 'spe', "Santa's Paradise Express")}<div class="amx-trip__act">{book('spe', 'Book Santa&rsquo;s Paradise Express')}<a class="amx-link" href="{RIDE}">Our Strasburg Christmas trains guide</a></div></div></li>
<li class="amx-trip amx-trip--xmas" id="ev-scl"><div class="amx-trip__n"><b>4</b><span>pm first train</span></div><div class="amx-trip__b"><h3>Santa Claus Limited, the quiet one</h3><p class="amx-trip__k">Wednesday to Friday evenings, December 2 to 18, 2026. Wednesdays and Thursdays at 4, 5, 6 and 7 pm; Fridays at 4, 5 and 6 pm.</p><p>Strasburg calls this its sensory-friendly Santa train. There are no carolers or musicians aboard, the cars are usually emptier than on weekends, and the ride passes Christmas lights on the farms after dark. Santa still visits every seat, and children can hand him a letter or wish list. The steam whistle does still blow, so warn a sound-sensitive child about that one.</p><p class="amx-trip__fare">Listed at $42.40 for ages 12 and up and $31.80 for ages 2 to 11, the lowest Christmas fares of the season, with Wednesday and Thursday coach seats the cheapest. Coach or First Class.</p>{chips(SCL, 'scl', 'Santa Claus Limited')}<div class="amx-trip__act">{book('scl', 'Book Santa Claus Limited')}</div></div></li>
<li class="amx-trip amx-trip--xmas" id="ev-nbc"><div class="amx-trip__n"><b>15</b><span>years running</span></div><div class="amx-trip__b"><h3>Night Before Christmas</h3><p class="amx-trip__k">Friday, Saturday and Sunday nights, November 21 to December 20, plus December 21, 22 and 23, 2026</p><p>An evening train that has been part of Lancaster County&rsquo;s December for 15 years. A storyteller in your car reads Clement Clarke Moore&rsquo;s <i>&rsquo;Twas the Night Before Christmas</i> and other holiday stories, carolers sing and dance through the aisle, everyone gets milk and cookies, and Santa comes by before the end. Outside, farms and houses are lit up for the season.</p><p class="amx-trip__fare">Listed at $47.70 for ages 12 and up and $37.10 for ages 2 to 11; under 2 free on a lap. Coach is the lively choice; First Class is quieter and needs photo ID at check-in.</p>{chips(NBC, 'nbc', 'Night Before Christmas')}<div class="amx-trip__act">{book('nbc', 'Book Night Before Christmas')}</div></div></li>
</ol>
<div class="stb-pair">{img('2026/03/SantaExpress2.webp', 'Santa in a red suit leaning over a train seat toward two smiling boys in red knit hats', 1920, 1080, 'Santa making his rounds on Santa&rsquo;s Paradise Express.')}{img('2026/04/NightBeforechristmas.webp', 'A storyteller in a red dress and hat reading a picture book aloud in a wooden coach decorated with wreaths', 1920, 1080, 'Story time on the Night Before Christmas train.')}</div>
<p class="amx-note">What sells out first, according to the railroad: Saturday mornings on Santa&rsquo;s Paradise Express and Friday and Saturday nights on Night Before Christmas. Sundays, afternoon trains and December 21 and 22 have the most room. Fares, dates and times from the railroad&rsquo;s own Christmas pages, checked December 8, 2026; tickets are sold through Etix and all sales are final. A professional photographer rides with Santa, and photo packages are sold in the station.</p></section>
<section class="rtt-mp-sec amx" id="private" aria-labelledby="stb-priv-h"><h2 id="stb-priv-h">Your own car for Christmas</h2>
<p>If you would rather not share a car with strangers, Strasburg rents out whole cars and corners of cars on its Christmas trains. Most were already gone when we checked on December 8.</p>
<dl class="amx-roster">
<div><dt><b>The Christmas Club Car</b><span>$768.50 for up to 10 guests</span></dt><dd>Each December the table side of car No. 75, named for Henry K. Long, one of the 1958 buyers, becomes a decorated parlor with a loveseat, upholstered chairs and table space. One party per departure, with a First Class attendant, hot chocolate and cookies, and Santa&rsquo;s visit with a gift for each child 11 and under. Sold for both Santa&rsquo;s Paradise Express and Night Before Christmas. {ext(ETIX['club'].replace('&', '&amp;'), 'Paradise Express club car', 'amx-link')} &middot; {ext(ETIX['nbclub'].replace('&', '&amp;'), 'Night Before club car', 'amx-link')}</dd></div>
<div><dt><b>The Christmas Caboose</b><span>$491.31 for up to 10 guests</span></dt><dd>A wooden caboose built in 1925, with its stove, bunks, desk and cupola still in place. Kids can climb a short ladder to the cupola seats and look forward over the whole train, and the open back platform is the spot when the whistle blows. Lap infants do not count toward the 10. Listed as sold out on the Santa&rsquo;s Paradise Express page on December 8.</dd></div>
<div><dt><b>Larger private cars</b><span>Sold out for 2026</span></dt><dd>The Marian, parlor car No. 88 (37 guests), first class coach No. 118 (24 guests), the Lounge side of No. 75 (14 guests) and a whole coach for up to 70 were all marked sold out. Charters are booked by text: send the date, car and head count to the number on the railroad&rsquo;s Christmas charters page, which is worth watching early next fall.</dd></div>
</dl>
{img('2026/10/20230103_113140-scaled.webp', 'Inside a wooden parlor car with dining chairs, a lit Christmas tree, a red rug and arched stained glass windows', 1920, 933, 'A decorated first class car on a Strasburg Christmas train.')}
</section>'''

svg = '''<figure class="amx-prof" aria-labelledby="stb-line-c"><svg viewBox="0 0 720 200" role="img" aria-labelledby="stb-line-t stb-line-d"><title id="stb-line-t">The Strasburg Rail Road from East Strasburg to Leaman Place</title><desc id="stb-line-d">A sketch of the 4.5-mile line. Trains leave East Strasburg station on Gap Road, Route 741, run east through Amish farmland past Groff's Grove picnic area, and reach Leaman Place near Paradise, where the line meets Amtrak's Keystone Corridor. There the engine uncouples, runs around the train and couples on the other end for the trip back.</desc>
<path d="M50 120 C 160 112 230 90 330 96 S 520 120 640 104" fill="none" stroke="#1f3326" stroke-width="14" stroke-opacity=".16" stroke-linecap="round"/>
<path d="M50 112 C 160 104 230 82 330 88 S 520 112 640 96" fill="none" stroke="#231c19" stroke-width="3"/>
<path d="M600 40 L 690 168" stroke="#2f5d7a" stroke-width="4" stroke-dasharray="10 6"/>
<g class="amx-svg-dot"><circle cx="50" cy="112" r="8"/><circle cx="300" cy="87" r="6"/><circle cx="640" cy="96" r="8"/></g>
<g class="amx-svg-l"><text x="50" y="80" text-anchor="start">East Strasburg</text><text x="50" y="146" text-anchor="start" style="font-size:11.5px;font-weight:600">301 Gap Road, board here</text><text x="300" y="60" text-anchor="middle">Groff&#8217;s Grove</text><text x="300" y="122" text-anchor="middle" style="font-size:11.5px;font-weight:600">picnic stop on the way back</text><text x="628" y="132" text-anchor="end">Leaman Place</text><text x="628" y="150" text-anchor="end" style="font-size:11.5px;font-weight:600">near Paradise, engine runs around</text><text x="704" y="190" text-anchor="end" style="font-size:11px;font-weight:600">Amtrak Keystone line</text><text x="200" y="186" text-anchor="middle" style="font-size:11.5px;font-weight:600">about 2,500 acres of farmland</text></g>
<g class="amx-svg-trip"><path d="M50 18H640" stroke="#8c1005" stroke-width="6"/><text x="345" y="12" text-anchor="middle" style="font-size:11px">4.5 miles out, 4.5 back, 45 minutes</text></g></svg>
<figcaption id="stb-line-c">A sketch, not to scale. With no turntable at either end, the engine runs backward on the way out, then uncouples and moves to the other end of the train for the return, as it has since the line began.</figcaption></figure>'''

story = f'''<section class="rtt-mp-sec amx" aria-labelledby="story"><h2 id="story">The Methuselah of railroads</h2>
<p>In the early 1830s Strasburg was the richest and most populous town in Lancaster County, bigger even than Lancaster itself. Then in 1831 the Philadelphia and Columbia Railroad began its 82-mile line from Philadelphia to Columbia and missed the town by nearly five miles. Local businesses pushed back, and on June 9, 1832, Governor George Wolf signed a state charter for the Strasburg Rail Road, a short connecting line to the main line so Strasburg would not be left behind.</p>
<p>Little is recorded about the next twenty years. Enough shares were sold by 1835 to grade the roadbed, but the Panic of 1837 stalled the project. The railroad was running by 1837 with horses doing the pulling, it was incorporated in 1851, and that same year a secondhand Norris steam engine named the <i>William Penn</i> arrived. For decades its job was carrying passengers and freight to the junction with what became the Pennsylvania Railroad at Paradise.</p>
{svg}
<p>The hard years were long. A costly fire hit in 1871, streetcars reached Strasburg in 1908 and took riders away, and by 1954 the line had come through four wars, three depressions and one government takeover. It hauled roughly 200 carloads of freight a year on less than $3,000 in gross revenue, which made it the smallest and possibly the poorest railroad in the country. After storm damage from Hurricane Hazel, the Homsher estate filed to abandon it.</p>
<p>In late March 1958, a week after a blizzard dropped more than a foot of snow, Henry K. Long, Donald E. L. Hallock and a few other Lancaster rail fans met to talk about buying what people were calling &ldquo;the Methuselah of railroads.&rdquo; They spent most of that year clearing waist-high weeds, fixing rails and relaying ties, and the sale closed on November 1, 1958. A week later the line hauled a carload of freight to a Strasburg mill. Tourist trips followed: just under 9,000 riders in 1959, and more than 125,000 by 1962, when the group of 24 owners knew they had something. In 1960 they bought their first steam engine because the crowds needed more power.</p>
<aside class="amx-show stb-only" aria-labelledby="only-here"><p><b id="only-here">Still on its 1832 charter</b><span>Strasburg calls itself America&rsquo;s oldest short line railroad, and Wikipedia describes it as the oldest continuously operating standard gauge railroad in the western hemisphere. It runs the only operable 4-8-0 steam engine in North America and the only working wooden dining car in the country where riders can eat on the move. It is also a for-profit company owned by about 250 shareholders, so donations to it are not tax deductible.</span></p></aside>
<p>It never stopped being a real railroad. The freight department has grown again since 2008 and opened a new freight yard in 2023. The mechanical shop, enlarged to 30,000 square feet in 2016 and 2017, restores locomotives and cars for other railroads, museums and heavy industry, and was the first steam railroad shop to hold both the ASME &ldquo;S&rdquo; and NBIC &ldquo;R&rdquo; stamps, so it can design and build boilers as well as repair them. The railroad celebrated its 175th anniversary in 2007 and received a Pennsylvania Historical and Museum Commission marker in May 2011. Hollywood has borrowed its cars and engines since the 1950s, including for <i>Raintree County</i> (1956) with Elizabeth Taylor. Today it carries about 300,000 riders a year, the most of any tourist railroad in the continental United States.</p>
<p>The state&rsquo;s Railroad Museum of Pennsylvania, opened in 1975 directly across Gap Road, is a separate institution. It was built in Strasburg because of the rail connection this little line provides.</p>
<h3 class="amx-h3" id="roster">Five steam engines and a wooden diner</h3>
<p>All 20 operating passenger cars and five working steam engines are restored and kept running in Strasburg&rsquo;s own shop. Each 45-minute trip burns about half a ton of coal and about 1,000 gallons of water; restoring an engine costs about half a million dollars, and keeping the fleet safe runs about $150,000 a year.</p>
<dl class="amx-roster">
<div><dt><b>No. 475</b><span>Baldwin, June 1906, 4-8-0</span></dt><dd>Built in Philadelphia for the Norfolk and Western, which used it until 1962. The oldest engine on the roster and the second largest, it turned 100 in 2006 and is the only operable twelve-wheeler in North America. Grown-ups can book a #475 In-Cab Experience.</dd></div>
<div><dt><b>No. 90</b><span>1924, 2-10-0</span></dt><dd>The youngest steam engine here and the biggest, the one most visitors picture when they think of Strasburg. It also has an in-cab experience.</dd></div>
<div><dt><b>No. 89</b><span>1910, 2-6-0</span></dt><dd>The usual pick for shorter trains.</dd></div>
<div><dt><b>No. 31</b><span>Baldwin, 1908, 0-6-0</span></dt><dd>Bought in summer 1960 as Canadian National No. 7312, it was the first steam engine returned to revenue passenger service in the United States.</dd></div>
<div><dt><b>Thomas</b><span>Porter, 1917, 0-6-0</span></dt><dd>A real steam engine bought in 1998 and remodeled to look like Thomas the Tank Engine. It comes out for Day Out With Thomas.</dd></div>
<div><dt><b>Lee E. Brenner Dining Car</b><span>Car No. 93</span></dt><dd>The wooden diner where Dining Car riders, Dinner on the Rails guests and Santa&rsquo;s Paradise Express diners eat on the move.</dd></div>
<div><dt><b>L.O.&amp;S. motor car</b><span>1915, self-propelled</span></dt><dd>A rare railcar from the Lancaster, Oxford and Southern, which once ran on three-foot narrow gauge track in southern Lancaster County.</dd></div>
</dl>
</section>'''

rides = f'''<section class="rtt-mp-sec amx amx-trips" id="trips" aria-labelledby="stb-trips-h"><span id="see" class="stb-anchor"></span><span id="plan" class="stb-anchor"></span><h2 id="stb-trips-h">The ride to Leaman Place and back</h2>
<p>Outside the holidays the everyday train is the Daily Excursion, and almost everything else is a themed version of the same 45-minute trip. A recorded commentary covers the railroad and the farms, and the train pauses at the far end while the engine changes ends.</p>
<ol class="amx-list" role="list">
<li class="amx-trip" id="ev-daily"><div class="amx-trip__n"><b>45</b><span>minutes</span></div><div class="amx-trip__b"><h3>Daily Excursion Train</h3><p class="amx-trip__k">Most dates through the year; departure times change by date</p><p>A 9-mile round trip behind steam past about 2,500 acres of farmland, much of it worked by Amish neighbors, with corn, alfalfa, soybeans and tobacco in the growing season. A share of each ticket goes to the Lancaster Farmland Trust to help keep that land in farming. Seat classes have included Coach, Open Air, First Class and the Dining Car.</p><p class="amx-trip__fare">Listed at $32.40 for ages 12 and up and $26.62 for ages 2 to 11; under 2 free on a lap.</p><div class="amx-trip__act">{book('daily', 'Find a Daily Excursion date')}</div></div></li>
<li class="amx-trip" id="ev-shop"><div class="amx-trip__n"><b>10</b><span>guests max</span></div><div class="amx-trip__b"><h3>Behind-the-scenes tours</h3><p class="amx-trip__k">Hostling Tour: 2 hours, ages 10 and up. Mechanical Shop Tour: 60 minutes, ages 5 and up.</p><p>On the Hostling Tour, capped at 10 people, you watch a crew prepare a steam engine for the day. The shop tour walks through the place where the wooden coaches and engines are rebuilt. Older kids who ask how the engine works will get real answers.</p><div class="amx-trip__act">{ext('https://strasburgrailroad.com/behind-the-scenes-tours/', 'Tour details', 'amx-btn')}</div></div></li>
<li class="amx-trip" id="ev-thomas"><div class="amx-trip__n"><b>1</b><span>blue engine</span></div><div class="amx-trip__b"><h3>Day Out With Thomas and the kid theme days</h3><p class="amx-trip__k">Set dates, announced on the special events page</p><p>Thomas weekends are the biggest kid event of the year, and Princess Day, Superhero Day and Mermaids and Pirates Day are on the 2026 menu too. Seats are limited, and birthday parties are not offered on Thomas, Christmas or Easter Bunny trains.</p><div class="amx-trip__act"><button type="button" class="amx-btn" data-amx-alert="thomas">Email me about Thomas dates</button></div></div></li>
<li class="amx-trip" id="ev-adult"><div class="amx-trip__n"><b>21</b><span>and up</span></div><div class="amx-trip__b"><h3>Grown-up trains</h3><p class="amx-trip__k">Wine and Cheese, Whiskey on the Rails, Dinner on the Rails by Caf&eacute; 1832, Murder Mystery, the Elegant Express, Mother&rsquo;s Day Brunch, in-cab experiences</p><p>Dinner on the Rails is cooked by Caf&eacute; 1832&rsquo;s team and served in the Brenner dining car. Under Pennsylvania law alcohol is served only while the train is moving and must be finished before you step off.</p><div class="amx-trip__act">{ext('https://strasburgrailroad.com/all-special-events/', 'All special events', 'amx-btn')}</div></div></li>
<li class="amx-trip" id="ev-fall"><div class="amx-trip__n"><b>4</b><span>fall trains</span></div><div class="amx-trip__b"><h3>October trains</h3><p class="amx-trip__k">The Haunting of Pumpkin Junction, Pumpkins in Paradise, The Brakeman&rsquo;s Curse, A Night of Smoke and Silk</p><p>The Haunting of Pumpkin Junction is the family mystery, about 70 minutes; The Brakeman&rsquo;s Curse runs about 60 minutes and A Night of Smoke and Silk about five hours. Compare others in our guide to {'<a href="/blog/halloween-train-ride-pennsylvania">Halloween train rides in Pennsylvania</a>'}.</p><div class="amx-trip__act"><button type="button" class="amx-btn" data-amx-alert="fall">Email me about fall 2027</button></div></div></li>
</ol>
<div class="stb-pair">{img('2026/04/DailyExcursion.webp', 'A steam engine pulling red and yellow wooden coaches past a field of sunflowers under a blue sky', 1920, 1080, 'The Daily Excursion in summer, past the sunflowers.')}{img('2026/04/CRP0777-1-copy-1-scaled.webp', 'Santa waving beside steam engine No. 90 at night under the decorated Groff&rsquo;s Grove sign', 1920, 1325, 'Santa and No. 90 at Groff&rsquo;s Grove.')}</div>
<h3 class="amx-h3">What a Strasburg ticket costs</h3>
<div class="amx-tbl"><table><caption class="rtt-sr">Strasburg Rail Road listed fares, December 2026</caption><thead><tr><th scope="col">Train</th><th scope="col">Ages 12 and up</th><th scope="col">Ages 2 to 11</th><th scope="col">Under 2</th><th scope="col">When</th></tr></thead><tbody>
<tr><th scope="row">Santa&rsquo;s Paradise Express</th><td>$47.70</td><td>$37.10</td><td>Free</td><td>Weekends to Dec 20, daily Dec 21 to 24</td></tr>
<tr><th scope="row">Santa Claus Limited</th><td>$42.40</td><td>$31.80</td><td>Free</td><td>Wednesday to Friday evenings to Dec 18</td></tr>
<tr><th scope="row">Night Before Christmas</th><td>$47.70</td><td>$37.10</td><td>Free</td><td>Friday to Sunday nights to Dec 20, plus Dec 21 to 23</td></tr>
<tr><th scope="row">Daily Excursion Train</th><td>$32.40</td><td>$26.62</td><td>Free</td><td>Most dates, 45 minutes</td></tr>
</tbody></table></div>
<p class="amx-note">Listed fares from each ride&rsquo;s page on strasburgrailroad.com, checked December 8, 2026; your seat class and date can change the total at checkout. Private Christmas cars are a flat price per party. Groups of 15 or more get lower Coach and Open Air fares and 10% off in the gift shop (groups@strasburgrailroad.com), and the railroad sells annual and seasonal memberships and gift cards.</p>
</section>
<section class="rtt-mp-sec amx amx-year" id="year" aria-labelledby="stb-year-h"><h2 id="stb-year-h">Strasburg through the seasons</h2>
<p>The railroad runs nearly all year, with themed trains layered on top of the daily steam trip. This is how the 2026 calendar fell.</p>
<ul class="amx-cal" role="list"><li><b>Spring</b><span>Daily trains, kid theme days, Mother&rsquo;s Day brunch; Groff&rsquo;s Grove picnic area opens April 1</span></li><li><b>Summer</b><span>Open air cars, costumed characters and vaudeville-style shows Thursday to Sunday, May through September</span></li><li><b>October</b><span>Pumpkin and mystery trains for families, ghost-story trains for older kids</span></li><li><b>November 21 to December 24</b><span>Santa&rsquo;s Paradise Express, Santa Claus Limited, Night Before Christmas and private Christmas cars</span></li><li><b>All year</b><span>Shop tours, in-cab experiences and grown-up tasting and dinner trains</span></li></ul>
<form class="amx-alert" id="ticket-alerts" novalidate aria-labelledby="stb-alert-h"><h3 id="stb-alert-h">Get one email when 2027 Strasburg tickets open</h3><p>Christmas Saturdays, private cars and Thomas weekends go first. Tick what you care about and we will write once when they go on sale.</p>
<fieldset><legend class="rtt-sr">Trains to hear about</legend><label><input type="checkbox" name="s" value="holiday-2027" checked><span>Christmas trains 2027</span></label><label><input type="checkbox" name="s" value="private"><span>Private Christmas cars</span></label><label><input type="checkbox" name="s" value="thomas"><span>Day Out With Thomas</span></label><label><input type="checkbox" name="s" value="fall"><span>October trains</span></label></fieldset>
<div class="amx-alert__row"><label class="rtt-sr" for="amx-email">Your email</label><input id="amx-email" type="email" autocomplete="email" inputmode="email" placeholder="you@example.com" required><button type="submit" class="amx-btn amx-btn--go"><span>Write to me</span></button></div><p class="amx-alert__err" role="alert"></p><p class="amx-alert__fine">Sent by Rally Takes the Train, a family train guide, not by the Strasburg Rail Road. One click unsubscribes. <a href="/privacy">Privacy policy</a></p><p class="amx-alert__ok" role="status" hidden></p></form>
</section>'''

kids = '''<section class="rtt-mp-sec amx" aria-labelledby="kids"><h2 id="kids">Choosing by the kid in the car seat</h2>
<ul class="amx-age" role="list"><li><b>Under 2</b><span>Free on a lap. The 4 pm Santa Claus Limited gets you home by bedtime, and 45 minutes is short enough for most babies.</span></li><li><b>2 to 5</b><span>Santa Claus Limited if loud music overwhelms them, Santa&rsquo;s Paradise Express if they love a crowd. Afterward, the Pint-Sized Pufferbelly and the playground give them a ride of their own.</span></li><li><b>6 to 11</b><span>Night Before Christmas, for the story and the lights after dark, or the caboose cupola if it is free next year. In summer, the open air car lets them hear and smell the engine.</span></li><li><b>11 and up</b><span>The Mechanical Shop Tour from age 5, the Hostling Tour from 10, and a walk across Gap Road to the state railroad museum.</span></li></ul>
<p>Around the station there is enough for a half day: the 15-inch gauge Pint-Sized Pufferbelly, a working Cagney miniature steam train, a pump car, 1930s cranky cars, a train-themed playground with free Wi-Fi for the grown-ups on the bench, a general store, a toy store and Caf&eacute; 1832. Birthday packages for children under 12 reserve a whole car for the ride, with lunch from the menu or boxed lunches eaten aboard or at the picnic grove.</p></section>'''

maps = 'https://www.google.com/maps/search/?api=1&amp;query='
before = f'''<section class="rtt-mp-sec amx" id="before" aria-labelledby="stb-before-h"><h2 id="stb-before-h">East Strasburg station basics</h2>
<div class="amx-depots"><div><h3>Where to board</h3><p>301 Gap Road, Ronks, PA 17572, on Route 741 about a mile and a half east of Strasburg&rsquo;s center square (mailing address PO Box 96, Strasburg, PA 17579). From Route 30, take Route 896 south to Route 741 east and turn left.</p>{ext(maps + 'Strasburg%20Rail%20Road%2C%20301%20Gap%20Road%2C%20Ronks%2C%20PA%2017572', 'Directions to the station')}</div><div><h3>How far it is</h3><p>About 25 minutes from Lancaster, an hour from York, 1 to 1.5 hours from Harrisburg and Hershey, 2 to 2.5 hours from Philadelphia and Baltimore, and 3 to 4 hours from New York City, by the railroad&rsquo;s own estimates.</p></div></div>
<ul class="amx-dos" role="list"><li><b>Board 10 to 15 minutes early.</b> Trains leave exactly on time. Gift shops and Caf&eacute; 1832 open an hour before the first train.</li><li><b>Parking is free and close.</b> Drop-offs are allowed by the station entrances; during big events remote lots with a free shuttle may be used.</li><li><b>Restrooms.</b> First class cars and coaches 58, 62, 65, 72 and 105 have them, and at least one is on every daily train. Open air cars do not, so stop at the station restrooms first.</li><li><b>Steps and the lift.</b> The historic cars do not meet ADA standards, but there is a mobile lift (400 pounds combined limit). Call the business office at 717-687-8421, weekdays 9 am to 4 pm, to plan boarding.</li><li><b>Strollers and snacks are fine.</b> Bring food and water; outside alcohol, smoking and pets are not allowed. Service animals are welcome.</li><li><b>No refunds.</b> Tickets cannot be refunded or transferred, but the railroad will work with you to move to another date. Trains run rain or shine; if severe weather cancels yours, you can rebook or take an e-gift card.</li><li><b>Questions?</b> Call 1-800-514-3849, text customer service at 717-983-0159, or email srrtrain@strasburgrailroad.com.</li></ul>
<p>Spending the weekend? The railroad keeps a lodging list on its site, and our guide to <a href="/blog/christmas-train-ride-pennsylvania">Christmas train rides in Pennsylvania</a> lists the other December trains within a drive.</p></section>
<section class="rtt-mp-sec amx" aria-labelledby="people"><h2 id="people">The crews behind the smoke</h2>
<p>Strasburg is a working company: crews fire the engines, run freight, staff the station and rebuild wooden coaches in the shop. Riding, buying from the gift shops, booking a group trip and sharing the railroad&rsquo;s posts on {ext('https://www.facebook.com/StrasburgRailRoad', 'Facebook', '')}, {ext('https://www.instagram.com/strasburgrailroad', 'Instagram', '')} and {ext('https://x.com/StrasburgRR', 'X', '')} all keep it going. It also posts jobs on its careers page and runs a live webcam of the station.</p></section>'''

share = '''<aside class="amx amx-share" aria-labelledby="amx-share-h" data-ke-skip><img src="''' + WP + '''2026/04/DailyExcursion.webp" alt="" width="1920" height="1080" loading="lazy" decoding="async"><div><h2 id="amx-share-h">Planning this with grandparents?</h2><p>Send them the three Christmas trains, the fares and the station address in one link.</p><div class="amx-share__b"><button type="button" class="amx-btn amx-btn--go" data-amx-share="native" hidden>Share</button><button type="button" class="amx-btn" data-amx-share="copy">Copy link</button>''' + ''.join(
    f'<a class="amx-chip" data-amx-share="{k}" data-ke-skip data-no-rbo{EXT if k not in ("sms","email") else ""} href="#">{t}</a>'
    for k, t in [('sms','Text'),('whatsapp','WhatsApp'),('facebook','Facebook'),('pinterest','Pinterest'),('email','Email'),('x','X'),('threads','Threads'),('bluesky','Bluesky'),('reddit','Reddit')]) + '</div></div></aside>'

src = [('https://strasburgrailroad.com/', 'Strasburg Rail Road official website'),
       ('https://strasburgrailroad.com/event/santas-paradise-express/', 'Santa&rsquo;s Paradise Express (dates, fares, seats)'),
       ('https://strasburgrailroad.com/event/santa-claus-limited/', 'Santa Claus Limited (times, fares)'),
       ('https://strasburgrailroad.com/event/night-before-christmas/', 'Night Before Christmas (dates, fares)'),
       ('https://strasburgrailroad.com/christmas-private-charters/', 'Christmas private charters and the caboose'),
       ('https://strasburgrailroad.com/history/', 'Strasburg Rail Road history'),
       ('https://strasburgrailroad.com/our-locomotives/', 'Locomotives and railroad facts'),
       ('https://strasburgrailroad.com/faq/', 'Frequently asked questions (restrooms, access, pets, refunds)'),
       ('https://strasburgrailroad.com/what-to-expect/', 'What to expect on the ride'),
       ('https://www.facebook.com/StrasburgRailRoad', 'Strasburg Rail Road on Facebook'),
       ('https://www.instagram.com/strasburgrailroad', 'Strasburg Rail Road on Instagram'),
       ('https://x.com/StrasburgRR', 'Strasburg Rail Road on X'),
       ('https://en.wikipedia.org/wiki/Strasburg_Rail_Road', 'Strasburg Rail Road on Wikipedia')]
sources = '<details class="rtt-post__box rtt-mu-src"><summary class="rtt-post__box-k">Sources</summary><ul>' + ''.join(f'<li>{ext(u, t, "stb-src")}</li>' for u, t in src) + '''</ul>
<p>Written from the railroad&rsquo;s own pages and social accounts, with Wikipedia for a few early dates (the 1832 signing, the <i>William Penn</i>, the 1871 fire, streetcars and Hurricane Hazel). Christmas dates, fares and policies checked December 8, 2026. Photos courtesy of the Strasburg Rail Road.</p></details>'''

FAQ = [
("Does the Strasburg Rail Road have a Christmas train?", "Yes, three. Santa's Paradise Express runs every half hour on weekends from November 21 to December 20, on November 27 and daily December 21 to 24, 2026, with Santa, carolers and brass. Santa Claus Limited is the quieter sensory-friendly evening train, Wednesday to Friday, December 2 to 18. Night Before Christmas is the evening storytelling train with milk and cookies."),
("How much are Strasburg Christmas train tickets?", "On December 8, 2026 the railroad listed Santa's Paradise Express and Night Before Christmas at $47.70 for ages 12 and up and $37.10 for ages 2 to 11, and Santa Claus Limited at $42.40 and $31.80. Children under 2 ride free on a lap. Seat class and date can change the price at checkout."),
("What is Santa's Paradise Express?", "It is Strasburg's busiest Christmas train: a 45-minute steam round trip to Paradise with Santa visiting every family, carolers and brass musicians in each car, and a gift from the North Pole for every family. You can ride in Coach, First Class with a cookie and hot chocolate, or the Dining Car with a meal."),
("Is there a sensory-friendly Santa train in Lancaster County?", "Yes. Santa Claus Limited at Strasburg is built for families who want a calmer visit: no carolers or musicians aboard, usually fewer riders, and Santa stops at every seat. It runs Wednesdays and Thursdays at 4, 5, 6 and 7 pm and Fridays at 4, 5 and 6 pm, December 2 to 18, 2026. The steam whistle still sounds."),
("What time do the Strasburg Santa trains leave?", "Santa's Paradise Express leaves every half hour through the day on its dates. Santa Claus Limited leaves at 4, 5, 6 and 7 pm Wednesdays and Thursdays and at 4, 5 and 6 pm Fridays. Night Before Christmas runs in the evening. The Etix calendar on the railroad's site shows each day's exact times; board 10 to 15 minutes early."),
("Which Strasburg Christmas trains sell out first?", "The railroad says Saturday mornings on Santa's Paradise Express and Friday and Saturday nights on Night Before Christmas go first. Sundays, afternoon departures and December 21 and 22 have the most seats. Private cars, the caboose and the larger charters were sold out on December 8, 2026."),
("Is there a Polar Express train at Strasburg?", "No. The Strasburg Rail Road does not run The Polar Express. Its Christmas trains are its own: Santa's Paradise Express, Santa Claus Limited and Night Before Christmas, which has a storyteller reading 'Twas the Night Before Christmas. Our Pennsylvania Christmas train guide lists other holiday trains in the state."),
("How much are Strasburg Rail Road tickets?", "The Daily Excursion Train was listed at $32.40 for ages 12 and up and $26.62 for ages 2 to 11 when we checked on December 8, 2026, with under 2 free on a lap. Special trains are priced separately. Groups of 15 or more get lower Coach and Open Air fares; there are no public promo codes on the railroad's site."),
("Is the Strasburg Rail Road open today?", "The Daily Excursion Train runs on most dates, but times change with the season and special events. Pick your date on the railroad's Train Schedule and Book Tickets page to see that day's trains, or call 1-800-514-3849. Trains run rain or shine unless severe weather cancels them."),
("How long is the Strasburg train ride?", "Regular rides, including the Christmas trains, the dinner trains and most event trains, are 45-minute round trips: 4.5 miles east to Leaman Place near Paradise and 4.5 miles back. A few October trains run longer, such as The Haunting of Pumpkin Junction at about 70 minutes."),
("Does the Strasburg Rail Road have Thomas the Tank Engine?", "Yes. Its Thomas is a real 0-6-0 steam engine built by Porter in 1917, bought in 1998 and remodeled to look like the storybook character. Thomas runs at Day Out With Thomas events on set dates; birthday packages are not offered on those days."),
("What steam engines run at Strasburg?", "Five: No. 475, a 1906 Baldwin 4-8-0 and the only operable twelve-wheeler in North America; No. 90, a 1924 2-10-0 and the largest; No. 89, a 1910 2-6-0; No. 31, a 1908 Baldwin 0-6-0 that was the first steam engine returned to US revenue passenger service; and Thomas, a 1917 Porter."),
("Why does the Strasburg train go backward?", "There is no turntable on the line. The engine pulls the train backward for the first part of the trip, then at Leaman Place it uncouples, runs around the train and couples on the other end for the return, the same way the railroad has worked since 1832."),
("Is the Strasburg Rail Road the same as the Railroad Museum of Pennsylvania?", "No. The Railroad Museum of Pennsylvania, directly across Gap Road, is a state museum that opened in 1975. The Strasburg Rail Road is a private, for-profit railroad owned by about 250 shareholders. Many families visit both on the same day."),
("Can you eat on the Strasburg Rail Road?", "Yes. The Lee E. Brenner Dining Car serves meals on board, Cafe 1832 runs Dinner on the Rails, and the station has a cafe and general store. You may bring your own food and water, and from spring the Groff's Grove picnic area along the line has tables, grills and a playground."),
("Is the Strasburg Rail Road wheelchair accessible?", "Not fully. The historic cars do not meet ADA standards, but the railroad has a mobile lift with a 400-pound combined limit and other accommodations. Call the business office at 717-687-8421, weekdays 9 am to 4 pm, before you book."),
("Can I bring my dog on the Strasburg train?", "No. Pets are not allowed on trains or in the station mall and platform areas. Service animals are permitted everywhere customers go."),
("Does the Strasburg Rail Road give refunds?", "No. All sales are final and tickets are non-transferable, but if you cannot make your time the railroad will work with you to rebook on another date. If severe weather cancels a train, you can rebook or take an e-gift card."),
("Who owns the Strasburg Rail Road?", "The Strasburg Rail Road Company, a private company with about 250 shareholders. It traces back to the group of Lancaster rail fans led by Henry K. Long and Donald E. L. Hallock who bought the line from the Homsher estate on November 1, 1958, when it was about to be abandoned."),
("What else is near the Strasburg Rail Road?", "The Railroad Museum of Pennsylvania is across Gap Road, the Choo Choo Barn is in Strasburg and the National Toy Train Museum is about a mile away. The Ma and Pa Railroad Heritage Village is about 20 miles off, and the Stewartstown Railroad is about 28 miles away."),
]
faq_html = f'<h2 id="faq">Strasburg Rail Road: <em>{len(FAQ)} questions families ask</em></h2><div class="rtt-post__faq">' + ''.join(
    f'<details id="faq-{i}"><summary>{H.escape(q, quote=False)}</summary><p>{H.escape(a, quote=False)}</p></details>' for i, (q, a) in enumerate(FAQ, 1)) + '</div>'

# ---- JSON-LD ----
ST = {"@type": "TrainStation", "name": "Strasburg Rail Road East Strasburg station", "address": {"@type": "PostalAddress", "streetAddress": "301 Gap Road", "addressLocality": "Ronks", "addressRegion": "PA", "postalCode": "17572", "addressCountry": "US"}}
def trip(i, name, desc, url, lo, hi, avail="InStock", img_=None):
    n = {"@type": "TouristTrip", "@id": P + "#trip-" + i, "name": name, "description": desc, "touristType": "Families with children", "provider": {"@id": P + "#operator"},
         "itinerary": {"@type": "ItemList", "itemListElement": [{"@type": "ListItem", "position": 1, "item": ST}]},
         "offers": {"@type": "AggregateOffer", "url": url, "priceCurrency": "USD", "lowPrice": lo, "highPrice": hi, "availability": "https://schema.org/" + avail}}
    if img_: n["image"] = WP + img_
    return n
new = []; types = []
for n in graph['@graph']:
    t = n.get('@type'); types.append(t)
    if t == 'Event': continue
    if t == ['TouristAttraction', 'Museum'] or (isinstance(t, list) and 'Museum' in t):
        n['priceRange'] = '$26 to $48 per rider; private Christmas cars $491 to $769'; n['isAccessibleForFree'] = False; n['telephone'] = '+1-800-514-3849'
        n['additionalProperty'] = [{"@type": "PropertyValue", "name": k, "value": v} for k, v in [
            ("Santa's Paradise Express fare, 2026", "$47.70 ages 12 and up, $37.10 ages 2 to 11, under 2 free on a lap"),
            ("Santa Claus Limited fare, 2026", "$42.40 ages 12 and up, $31.80 ages 2 to 11"),
            ("Night Before Christmas fare, 2026", "$47.70 ages 12 and up, $37.10 ages 2 to 11"),
            ("Daily Excursion Train fare", "$32.40 ages 12 and up, $26.62 ages 2 to 11"),
            ("Ride length", "45-minute round trip, 4.5 miles each way to Leaman Place near Paradise"),
            ("Pets", "No pets; service animals allowed")]]
        n['hasOfferCatalog'] = {"@type": "OfferCatalog", "name": "Strasburg Rail Road trains", "itemListElement": [{"@id": P + "#trip-" + k} for k in ("spe", "scl", "nbc", "daily")]}
        n['image'] = WP + '2026/04/DailyExcursion.webp'
    if t == 'WebPage': n['dateModified'] = '2026-12-08'
    if t == 'BlogPosting': n['dateModified'] = '2026-12-08T17:00:00-08:00'
    if t == 'FAQPage':
        n['mainEntity'] = [{"@type": "Question", "name": q, "acceptedAnswer": {"@type": "Answer", "text": a}} for q, a in FAQ]
    new.append(n)
new += [
 trip("spe", "Santa's Paradise Express", "45-minute steam round trip to Paradise with Santa, carolers, brass musicians and a gift for every family; every half hour on weekends November 21 to December 20, November 27 and daily December 21 to 24, 2026.", ETIX['spe'], 37.10, 47.70, img_='2026/03/SantaExpress2.webp'),
 trip("scl", "Santa Claus Limited", "Sensory-friendly evening Santa train with no live music, Wednesday to Friday, December 2 to 18, 2026.", ETIX['scl'], 31.80, 42.40, img_='2026/04/CRP0777-1-copy-1-scaled.webp'),
 trip("nbc", "Night Before Christmas", "Evening storytelling train with 'Twas the Night Before Christmas, carolers, milk and cookies and Santa; Friday to Sunday nights to December 20 plus December 21 to 23, 2026.", ETIX['nbc'], 37.10, 47.70, img_='2026/04/NightBeforechristmas.webp'),
 trip("daily", "Daily Excursion Train", "Fully narrated 45-minute steam round trip from East Strasburg to Leaman Place near Paradise through Lancaster County farmland.", ETIX['daily'], 26.62, 32.40, img_='2026/04/DailyExcursion.webp'),
]
assert not any(n.get('@type') == 'Event' for n in new)
graph['@graph'] = new
ld = '<script type="application/ld+json">' + json.dumps(graph, ensure_ascii=False).replace('</', '<\\/') + '</script>\n'

# ---- JS (stewartstown amx script retargeted) ----
js = open(W + 'ssr.js').read()
JR = [('ssr-js', 'stb-js'), ('window.__ssr', 'window.__stb'), ('data-ssr-d', 'data-stb-d'), ('ssr-gone', 'stb-gone'),
 ('{"holiday-2027":"Santa and Grinch trains 2027","family":"Spring and character trains","fall":"Fall Foliage Express","motor-car":"Motor car to New Freedom","hott-seat":"HOTT Seat"}',
  '{"holiday-2027":"Christmas trains 2027","private":"Private Christmas cars","thomas":"Day Out With Thomas","fall":"October trains"}'),
 ('stewartstown-railroad-pennsylvania', SLUG), ('Stewartstown Railroad: Santa and Grinch trains, the motor car trip and tips for families', 'Strasburg Rail Road: three Christmas trains, fares and tips for families'),
 ('museum:"stewartstown"', 'museum:"strasburg"'), ('item_id:"stewartstown"', 'item_id:"strasburg"'), ('"ssr-1"', '"stb-1"'), ('pa-stewartstown', 'pa-strasburg'),
 ('b.set("railroad","Stewartstown Railroad")', 'b.set("railroad","Strasburg Rail Road")'), ('"Stewartstown"', '"Strasburg"'),
 ('The Stewartstown Railroad Christmas trains and tips: ', 'Strasburg Rail Road Christmas trains and tips: ')]
for a, b in JR:
    assert a in js, a; js = js.replace(a, b)
assert 'tewartstown' not in js and 'ssr' not in js, re.findall(r'.{20}(?:tewartstown|ssr).{20}', js)

css = '''<style id="stb-css">
.rtt-post.rtt-post .amx p.stb-days{display:flex!important;flex-wrap:wrap;align-items:center;gap:6px 8px;margin:4px 0 14px!important}
.rtt-post.rtt-post .amx p.stb-days b{min-width:86px;font:800 14px/1.2 "Nunito",sans-serif;color:var(--ink)}
.rtt-post.rtt-post .amx p.stb-days small{font-weight:600;opacity:.75;margin-left:4px}
.rtt-post.rtt-post .amx .stb-days .amx-chip.stb-gone{opacity:.45;text-decoration:line-through;pointer-events:none}
.rtt-post.rtt-post .amx .stb-pair{display:grid;grid-template-columns:1fr 1fr;gap:14px;margin:22px 0}
.rtt-post.rtt-post .amx .stb-pair .amx-ph{margin:0!important}
.rtt-post.rtt-post .amx .amx-ph img{width:100%;height:auto;display:block}
.rtt-post.rtt-post .amx .stb-pair .amx-ph img{aspect-ratio:3/2;object-fit:cover}
@media (max-width:600px){.rtt-post.rtt-post .amx p.stb-days b{flex-basis:100%}.rtt-post.rtt-post .amx .stb-pair{grid-template-columns:1fr}}
.stb-anchor{display:block;height:0;scroll-margin-top:110px}
.rtt-post.rtt-post .amx .stb-only{margin:26px 0!important}
.rtt-post.rtt-post.amx-page .amx-share img{object-fit:cover}
</style>'''

body = (top + '<div class="rtt-post rtt-mu-page rtt-mp amx-page">\n' + toc + xmas + story + rides + kids + before + nearby + share + more + claim + sources + '\n' + faq_html + '\n' + crumb + '\n</div>\n' + ld + xl + amx_fonts + amx_css + css + js)
open(W + 'body.html', 'w').write(body)
vis = H.unescape(re.sub(r'<[^>]+>', ' ', re.sub(r'<(script|style|svg)\b[\s\S]*?</\1>', ' ', body)))
print('words', len(vis.split()), 'bytes', len(body), 'types', types)
print('bad', [w for w in ['—', '–', '!', 'agical', 'rtt-s1', 'rtt-mp-rally', 'amazon', 'coloring'] if w in (vis if w in ('!',) else body)])
