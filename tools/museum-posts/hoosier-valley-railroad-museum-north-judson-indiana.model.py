PUBLISH_AT = "2026-12-09T10:06:00-08:00"   # publish moment, Pacific (playbook section 8, step 10); the lead sets it
# Hoosier Valley Railroad Museum guide to the Colebrookdale standard (Dec 9 2026, batch 7, museum agent E). Every edit is
# a find and replace on the stored post body (hoosier-valley-railroad-museum-north-judson-indiana.prev.html, built from
# the public ?format=json item.body stored part) that must match exactly as many times as given. Run:
# python3 tools/museum-posts/hoosier-valley-railroad-museum-north-judson-indiana.model.py [publish moment]
# (writes the .html beside it)
#
# Research, December 9 2026: FareHarbor company hoosiervalley has one item, the Santa Train (457853); its calendar lists
# five departures (10:00, 12:00, 14:00, 16:00, 18:00 Central) on December 12 and 19, 2026 and nothing from January to
# December 2027. Book pages for December 12 at 4 pm (2133696405) and December 19 at noon (2133696394): Economy Coach $25
# ages 16+, $20 ages 3 to 15; Standard Coach $30 and $25 (none left on either); First Class lounge, Monon "Lynne", $35
# (up to 3 left on December 12 at 4 pm only); First Class private room, up to 3 people, $110 (1 left, same train); First
# Class private car N&W 300, up to 15 people, $875 (none left); toddlers 0 to 2 free. The item text: Santa visit, family
# photos, a gift for every child, free light refreshments on site. hoosiervalley.org Santa Trains page: Coach and First
# Class sold out apart from the December 12, 4 pm private room. Easter, Pumpkin and Ice Cream pages: fares as below,
# 2027 dates set for Easter only; none of them is on FareHarbor yet, so their buttons stay the ticket alerts and link
# to the museum's own pages, not to FareHarbor's item list. History: hoosiervalley.org Railroad History and About the
# Museum; Federal Register 81 FR 40394 (FRA, June 21, 2016) for the Town of North Judson's 2004 purchase from CSX.
import hashlib, json, os, re, sys
here = os.path.dirname(os.path.abspath(__file__))
slug = 'hoosier-valley-railroad-museum-north-judson-indiana'
src = open(os.path.join(here, slug + '.prev.html')).read()
s = src
PUB = sys.argv[1] if len(sys.argv) > 1 else PUBLISH_AT

def rep(old, new, count=1):
    global s
    n = s.count(old)
    assert n == count, (n, old[:140])
    s = s.replace(old, new)

def faq(n, old, new, count=1):
    global s
    i = s.index(f'<details id="faq-{n}">'); j = s.index('</details>', i)
    blk = s[i:j]
    assert blk.count(old) == count, (n, blk.count(old), old[:80])
    s = s[:i] + blk.replace(old, new) + s[j:]

RIDE = '/christmas-train-rides/indiana/santa-trains-north-judson'
TAIL = '?asn=fhdn&amp;asn-ref=rallytakesthetrain-usd&amp;ref=rallytakesthetrain-usd&amp;full-items=yes&amp;flow=no'
FH = lambda pk: f'https://fareharbor.com/embeds/book/hoosiervalley/items/{pk}/{TAIL}'
ATTR = 'target="_blank" rel="noopener sponsored" data-ke-skip data-no-rbo'
NEWTAB = '<span class="rtt-sr"> (opens in a new tab)</span>'
NEWTAB0 = '<span class="rtt-sr">(opens in a new tab)</span>'   # the Sources list's own spelling
DISC = '<p class="amx-note">Dates checked December 9, 2026. The buttons open the railroad&rsquo;s FareHarbor booking page in a new tab, and Rally may earn a commission at no cost to you.</p>'
HV = 'https://www.hoosiervalley.org'
FRN = 'https://www.federalregister.gov/documents/2016/06/21/2016-14533/petition-for-waiver-of-compliance'
PHOTO = 'https://cdn.filestackcontent.com/crop=dim:[0,0,2048,1230]/KX8Z1471TyG7SAU9yCFx'   # MUSEUM_HERO's first photo
SHARE = 'https://cdn.filestackcontent.com/crop=dim:[0,0,2048,1230]/resize=width:800/KX8Z1471TyG7SAU9yCFx'
OLD_FH_SANTA = ('https://fareharbor.com/embeds/book/hoosiervalley/items/457853/?asn=fhdn&amp;asn-ref=rallytakesthetrain-usd'
                '&amp;ref=rallytakesthetrain-usd&amp;bookable-only=yes&amp;full-items=yes&amp;flow=no')
OLD_FH_LIST = 'https://fareharbor.com/embeds/book/hoosiervalley/' + TAIL

# 1. Header line, glance panel ----------------------------------------------------------------------------------------
rep('North Judson, Indiana &middot; Updated December 8, 2026 &middot;', 'North Judson, Indiana &middot; Updated December 9, 2026 &middot;')
rep('Santa Trains: coach $30 adults and $25 ages 3 to 15, economy coach $25 and $20, ages 0 to 2 free on a lap; first class is sold out. Online tickets add a booking fee.',
    'Santa Trains: economy coach $25 adults and $20 ages 3 to 15, coach $30 and $25, a first class lounge seat $35, ages 0 to 2 free on a lap; coach and nearly all first class seats were sold out on December 9. Online tickets add a booking fee.')
rep('<p class="rtt-mp-checked">Hours and prices as the museum posts them, checked December 8, 2026.',
    '<p class="rtt-mp-checked">Hours and prices as the museum posts them, checked December 9, 2026.')

# 2. Christmas section: the Santa Train card with its projected price, See live pricing and the ride page by name ------
rep('data-teaser="Santa works his way down the aisle to your seats here, and the 6:00 pm run rolls out after dark."',
    'data-teaser="A visit with Santa and a gift for every child on a one-hour ride, and the 6:00 pm run rolls out after dark."')
rep('<p>Two Saturdays are left this season, and the 2:00 and 4:00 trains go first. Each run is about an hour out into the countryside in cars dressed for Christmas, and it starts and ends at the depot on Mulberry Street.</p>',
    '<p>The season ends with two Saturdays, December 12 and 19. Each run is about an hour out into the countryside in cars dressed for Christmas, and it starts and ends at the depot on Mulberry Street.</p>')
rep('<li class="amx-trip amx-trip--xmas"><div class="amx-trip__n"><b>1</b><span>hour</span></div><div class="amx-trip__b"><h3>Santa Train, December 12 and 19, 2026</h3><p class="amx-trip__k">Saturdays at 10:00 am, 12:00 pm, 2:00 pm, 4:00 pm and 6:00 pm Central</p>'
    '<p>Santa does not wait at the end of the line here. He works his way down the aisle and stops at your seats, so every family gets a real visit, time for a picture and a gift from him for each child. The 6:00 pm run rolls out after dark.',
    '<li class="amx-trip amx-trip--xmas" id="ride-santa-train"><div class="amx-trip__n"><b>12</b><span>and 19 Dec</span></div><div class="amx-trip__b"><h3>Santa Train</h3><p class="amx-trip__k">Saturdays, December 12 and 19, 2026, at 10:00 am, 12:00 pm, 2:00 pm, 4:00 pm and 6:00 pm Central; about one hour</p>'
    '<p>Along the way your family visits with Santa, there is time for family photos, and every child gets a gift from him. Light refreshments at the depot are free for everyone. The 6:00 pm run rolls out after dark.')
rep('<p class="amx-trip__fare">Coach $30 adults, $25 ages 3 to 15. Economy coach $25 and $20. Children 2 and under ride free on a lap. First class is sold out for 2026. Online tickets add a booking fee.</p>',
    '<p class="amx-trip__fare"><b>$20 to $35</b> projected price a seat: economy coach $25 adults, $20 ages 3 to 15; coach $30 and $25; a first class lounge seat $35; 2 and under free on a lap. Select the button below to see live pricing.</p>')
rep(f'<a class="amx-btn amx-btn--go" href="{OLD_FH_SANTA}" {ATTR} data-amx-book="santa">See seats and book{NEWTAB}</a><a class="amx-link" href="{RIDE}">Our Santa Train page: every date and time</a>',
    f'<a class="amx-btn amx-btn--go" href="{FH(457853)}" {ATTR} data-amx-book="santa">See live pricing{NEWTAB}</a><a class="amx-link" href="{RIDE}">Santa Trains in North Judson: our full guide</a>')
rep('<p>Coach is the roomier of the two 1950s commuter cars; economy coach is a bit snugger and handy for a big group. Everyone who wants to sit together has to buy seats in the same car.',
    '<p>Coach is the roomier of the two 1950s commuter cars; economy coach is a bit snugger and handy for a big group. When we checked on December 9, coach was sold out, economy coach had seats on both Saturdays, and the only first class seats left were on the 4:00 pm train on December 12: a lounge seat in the Monon business car <i>Lynne</i> is $35 and its private room for up to three is $110. Everyone who wants to sit together has to buy seats in the same car.')
rep('<p class="amx-note">Dates and times from the museum&rsquo;s FareHarbor calendar and fares as the museum posts them, checked December 8, 2026. Tickets are sold by the museum through FareHarbor; Rally may earn a commission, at no cost to you.</p>', DISC)

# 3. History: the town's four railroads, what was abandoned and the two lines the museum kept ---------------------------
rep('The museum depot sits on the old Erie main line, and its excursions run south toward English Lake and the Kankakee River.</desc>',
    'The museum depot sits on the old Erie main line, and its excursions run out to English Lake and the Kankakee River.</desc>')   # English Lake is north of the town
rep('<p>The museum grew out of one steam engine. The C&amp;O gave its No. 2789, a 2-8-4 of the Kanawha type, to the city of Peru, Indiana, in 1961, and it stood in West Side Park there for about twenty years. In 1985 a group came together to try to restore it, and in 1988 they organized as the Miami County Steam Locomotive Association. They brought the engine to North Judson in 1989 and became the Hoosier Valley Railroad Museum in 1992.</p>',
    '<p>The museum grew out of one steam engine. Chesapeake and Ohio No. 2789, a 2-8-4 of the Kanawha type, left C&amp;O service in 1955, and in 1961, through the efforts of the Miami County Steam Locomotive Association, it went on display in the city park at Peru, Indiana. In 1988 the engine moved to North Judson, and from the spring of that year, with just No. 2789 at the end of a stub track, the volunteers set out to build a working railroad museum. The group took the name Hoosier Valley Railroad Museum in 1992.</p>')
rep('and they run excursion trains over the historic corridor south toward English Lake.</p>',
    'and they run excursion trains over the historic corridor out to English Lake.</p>\n'
    '<h3 class="amx-h3">The lines that left, and the two the town kept</h3>\n'
    '<p>The town was first called Brantwood. It took the name North Judson from Judson, one of the promoters of the Chicago and Great Eastern, '
    'the company the first line through town merged with in 1865. The New York Central&rsquo;s line, the old Indiana, Illinois and Iowa, became '
    'the Kankakee Belt Route, a way for freight to get around Chicago&rsquo;s crowded rail yards. Then almost everything was abandoned in the 1970s '
    'and 1980s; the New York Central tracks through town came up in 1983.</p>\n'
    '<p>Two pieces stayed. When the last stretch of the old Erie was railbanked and its tracks pulled up in 2004, a one mile segment at North '
    'Judson was donated to the museum, which runs it as its Erie Division along with the track it rebuilt on the old Erie right of way; parts of '
    'the rest are now the Erie Trail. The same year CSX filed to abandon the old C&amp;O through town. The museum worked to save it, and the Town '
    'of North Judson bought 33 miles of the line from CSX in 2004 to keep a rail corridor for the museum&rsquo;s excursions. The Chesapeake '
    '&amp; Indiana Railroad runs the C&amp;O segment between North Judson and Malden.</p>')

# 4. In the yard: Grasselli Tower's story from the museum's page; no visit claim ----------------------------------------
rep('<div><dt><b>Grasselli Tower</b><span>Being restored</span></dt><dd>A historic interlocking tower, one of the museum&rsquo;s special projects, and the spot for the spring egg hunt.</dd></div>',
    '<div><dt><b>Grasselli Tower</b><span>From East Chicago, 2009</span></dt><dd>A two-story wooden interlocking tower whose 68 levers worked the switches and signals on a busy stretch of the Indiana Harbor Belt in East Chicago for nearly a century. The museum moved it here in May 2009; it is now the centerpiece of the working signal system and the spot for the spring egg hunt.</dd></div>')
rep('<p>Stay a while after your ride. When we visited, we got to look inside the museum and walk around the other cars, and the volunteers were full of stories about each one. Ask them anything; they love talking trains.</p>',
    '<p>Stay a while after your ride. The depot holds hundreds of displays, with artifacts and photos from around the region, and the yard is right outside.</p>')
rep('and you can feel it: they are warm, they know their equipment, and they care about keeping this town&rsquo;s railroad history alive.',
    'and they care about keeping this town&rsquo;s railroad history alive.')

# 5. The other trips: projected price lines; their tickets are not on FareHarbor yet, so alerts first and the museum's
#    own pages (not FareHarbor's item list) ------------------------------------------------------------------------------
rep('<p class="amx-trip__fare">From $15. Coach $20 adults, $15 ages 3 to 15; first class in the N&amp;W 300 $35.</p>',
    '<p class="amx-trip__fare"><b>$15 to $35</b> projected price a seat: coach $20 adults, $15 ages 3 to 15; first class $25 in the Monon <i>Lynne</i> and $35 in the N&amp;W 300; the <i>Lynne</i>&rsquo;s private room for up to three is $80. Tickets are not on sale yet; the button below emails you when they open.</p>')
rep(f'<a class="amx-link" href="{OLD_FH_LIST}" {ATTR} data-amx-book="easter">Check the ticket page{NEWTAB}</a>',
    f'<a class="amx-link" href="{HV}/train-rides/special-events/easter-trains" target="_blank" rel="noopener">Easter Trains on the museum&rsquo;s site{NEWTAB}</a>')
rep('<p class="amx-trip__fare">Adults 16 and over $14, ages 3 to 15 $10, 2 and under free on a lap.</p>',
    '<p class="amx-trip__fare"><b>$10 to $14</b> projected price: adults 16 and over $14, ages 3 to 15 $10, 2 and under free on a lap. The button below emails you when the 2027 dates are posted.</p>')
rep('<p class="amx-trip__fare">Adults $20, ages 3 to 15 $14, ice cream included with paid tickets.</p>',
    '<p class="amx-trip__fare"><b>$14 to $30</b> projected price: open-air or coach $20 adults, $14 ages 3 to 15, first class in the N&amp;W 300 $30; two scoops come with every paid ticket.</p>')
rep('<p class="amx-trip__fare">From $15. Open-air, coach or first class.</p>',
    '<p class="amx-trip__fare"><b>$15 to $35</b> projected price a seat: open-air or coach $20 adults, $15 ages 3 to 15; first class $25 in the Monon <i>Lynne</i> and $35 in the N&amp;W 300; the <i>Lynne</i>&rsquo;s private room for up to three is $80.</p>')
rep(f'<a class="amx-link" href="{OLD_FH_LIST}" {ATTR} data-amx-book="pumpkin">Check the ticket page{NEWTAB}</a>',
    f'<a class="amx-link" href="{HV}/train-rides/special-events/pumpkin-trains" target="_blank" rel="noopener">Pumpkin Trains on the museum&rsquo;s site{NEWTAB}</a>')
rep('2027 dates for the excursions, Ice Cream and Pumpkin Trains were not posted when we checked on December 8, 2026. Fares as the museum lists them; online tickets add a booking fee.',
    '2027 dates for the excursions, Ice Cream and Pumpkin Trains were not posted when we checked on December 9, 2026, and only the Santa Train was on FareHarbor. Fares as the museum lists them; online tickets add a booking fee.')

rep('Outside December there are four kinds of ride, and the two seasonal ones sell out.',
    'Outside December there are four kinds of ride, and the two seasonal ones are among the museum&rsquo;s most popular.')   # its Easter and Pumpkin pages
rep('Easter and Pumpkin seats go fast in North Judson.', 'Easter and Pumpkin Trains are among the museum&rsquo;s most popular.')
rep('On the Santa Train, the moment Santa stops at your seats is the part kids remember, and a lot of families come back every December and make it their holiday tradition.',
    'On the Santa Train, the visit with Santa and his gift are the part kids remember.')   # no source for seat visits or repeat families

rep('Santa comes to your seats, so nobody has to stand in line, and 2 and under ride free on a lap.',
    'An hour-long ride with a visit from Santa and a gift for every child, and 2 and under ride free on a lap.')

# 6. Which car to book: the fare table is the FAQ's #fares target; the Santa Train's own classes after it ---------------
rep('<div class="amx-tbl"><table><caption class="rtt-sr">Hoosier Valley seating and posted fares</caption>',
    '<div class="amx-tbl" id="fares" tabindex="0" role="region" aria-label="Hoosier Valley seating and posted fares"><table><caption class="rtt-sr">Hoosier Valley seating and posted fares</caption>')
rep('<td>Adults means 16 and over. Little ones ride free on a lap on every train.</td></tr>\n</tbody></table></div>',
    '<td>Adults means 16 and over. Little ones ride free on a lap on every train.</td></tr>\n</tbody></table></div>\n'
    f'<p>The Santa Train sells its own classes: economy coach $25 adults and $20 ages 3 to 15, coach $30 and $25, a lounge seat in the <i>Lynne</i> $35, its private room for up to three $110, and the whole N&amp;W 300, for up to 15 people, $875. <a href="{RIDE}">Santa Trains in North Judson</a> has every date and time.</p>')

# 7. FAQ (visible text, then the FAQPage text where it is the same) ----------------------------------------------------
faq(1, f'Our <a href="{RIDE}">Santa Train page</a> has this year&rsquo;s dates and seats.', f'Our <a href="{RIDE}">North Judson Santa Train guide</a> has this year&rsquo;s dates and seats.')
rep('Our Santa Train page has this year', 'Our North Judson Santa Train guide has this year')   # FAQPage text
rep('Santa comes through the cars and visits each family at their seats, there is time for family photos, and every child gets a gift from Santa.',
    'Along the way you visit with Santa, there is time for family photos, and every child gets a gift from Santa. Light refreshments at the depot are free for everyone.', 2)
faq(3, 'First class is sold out for 2026. To sit together, everyone in your group has to buy seats in the same car.</p>',
    'On December 9 coach was sold out and the only first class seats left were on the 4:00 pm train on December 12. To sit together, everyone in your group has to buy seats in the same car. The <a href="#fares">fare table</a> has every class.</p>')
rep('First class is sold out for 2026. To sit together, everyone in your group has to buy seats in the same car."',
    'On December 9 coach was sold out and the only first class seats left were on the 4:00 pm train on December 12. To sit together, everyone in your group has to buy seats in the same car."')
faq(5, f'watch our <a href="{RIDE}">Santa Train page</a> for next year.', f'watch our <a href="{RIDE}">North Judson Santa Train guide</a> for next year.')
rep('watch our Santa Train page for next year.', 'watch our North Judson Santa Train guide for next year.')
rep('Tickets were not on sale yet when we checked on December 8, 2026.', 'Tickets were not on sale yet when we checked on December 9, 2026.', 2)
rep('The 2027 dates had not been announced when we checked on December 8, 2026.', 'The 2027 dates had not been announced when we checked on December 9, 2026.', 2)

# 8. Sources ----------------------------------------------------------------------------------------------------------
rep(f'<li><a href="https://fareharbor.com/embeds/book/hoosiervalley/" target="_blank" rel="noopener">The museum&rsquo;s FareHarbor ticket pages{NEWTAB0}</a></li>',
    f'<li><a href="{FH(457853)}" {ATTR}>Santa Train on FareHarbor{NEWTAB0}</a></li>'
    f'<li><a href="{HV}/train-rides/special-events/santa-trains" target="_blank" rel="noopener">Hoosier Valley Railroad Museum: Santa Trains{NEWTAB0}</a></li>'
    f'<li><a href="{HV}/history/railroad-history" target="_blank" rel="noopener">Hoosier Valley Railroad Museum: Railroad History of North Judson{NEWTAB0}</a></li>'
    f'<li><a href="{HV}/about-us" target="_blank" rel="noopener">Hoosier Valley Railroad Museum: About the Museum{NEWTAB0}</a></li>'
    f'<li><a href="{HV}/explore/grasselli-tower" target="_blank" rel="noopener">Hoosier Valley Railroad Museum: Grasselli Tower{NEWTAB0}</a></li>'
    f'<li><a href="{FRN}" target="_blank" rel="noopener">Federal Register, June 21, 2016: Federal Railroad Administration, Petition for Waiver of Compliance (Hoosier Valley Railroad Museum, the Town of North Judson&rsquo;s 2004 purchase from CSX){NEWTAB0}</a></li>')
rep('<p>Everything on this page comes from the museum&rsquo;s own website and social pages and, for history, Wikipedia, checked October 19, 2026. Hours and prices were checked again on December 8, 2026.</p>',
    '<p>Dates, fares and rules come from the museum&rsquo;s own pages and its FareHarbor listing, read December 9, 2026. History is from the museum&rsquo;s Railroad History, About the Museum and Grasselli Tower pages and the Federal Railroad Administration notice in the Federal Register (June 21, 2016), with a few details first found on Wikipedia.</p>')

# 9. Share card: a railroad photo, not Rally's book art (playbook 9g) ----------------------------------------------------
rep('<img src="https://res.cloudinary.com/hxoymedx/image/upload/f_auto,q_auto,c_fill,ar_4:3,w_800/Rally_Takes_The_Train_Page_8.png" alt="" width="800" height="600" loading="lazy" decoding="async">',
    f'<img src="{SHARE}" alt="" width="800" height="480" loading="lazy" decoding="async">')

# 10. Structured data: publish date, the railroad photo in place of Rally's book art -------------------------------------
rep('"datePublished": "2026-10-19", "dateModified": "2026-12-08", "lastReviewed": "2026-12-08"',
    f'"datePublished": "{PUB}", "dateModified": "{PUB}", "lastReviewed": "2026-12-09"')
rep('"datePublished": "2026-10-19T08:00:00-07:00", "dateModified": "2026-12-08"', f'"datePublished": "{PUB}", "dateModified": "{PUB}"')
BOOK_IMG = 'https://res.cloudinary.com/hxoymedx/image/upload/f_auto,q_auto,c_limit,w_1200/Rally_Takes_The_Train_Page_4.png'
rep('{"@type": "ImageObject", "url": "' + BOOK_IMG + '", "width": 1200, "height": 1200, "caption": "Watercolor from Rally Takes the Train: Dad gives Rally the corgi a boost up the big train stairs"}',
    '{"@type": "ImageObject", "url": "' + PHOTO + '", "width": 2048, "height": 1230, "caption": "The Hoosier Valley Railroad Museum\'s first class private car dressed for the Santa Train"}', 2)
rep('"' + BOOK_IMG + '"', '"' + PHOTO + '"', 3)

# 11. More family train guides: the closing block every finished guide has (restyled by the Worker); only its styles were
#     left in this post. The section as it stands at the end of the Colebrookdale post (Dec 9 2026).
XL = ('<section class="rtt-xl" style="--xl-min:280px" aria-labelledby="rtt-xl-h"><p class="rtt-xl__eyebrow">Keep exploring</p><h2 class="rtt-xl__h" id="rtt-xl-h">More family train guides from Rally</h2><ul class="rtt-xl__grid">'
      '<li><a class="rtt-xl__card" href="/train-museums"><span class="rtt-xl__tag">Directory</span><span class="rtt-xl__t">Railway Museum Directory</span><span class="rtt-xl__d">650 train museums in all 50 states, with hours, tickets and train rides.</span><span class="rtt-xl__go" aria-hidden="true">Explore &rarr;</span></a></li>'
      '<li><a class="rtt-xl__card" href="/christmas-train-rides"><span class="rtt-xl__tag">Holiday</span><span class="rtt-xl__t">Christmas Train Rides</span><span class="rtt-xl__d">Santa trains and holiday light rides, sorted by state and town.</span><span class="rtt-xl__go" aria-hidden="true">Explore &rarr;</span></a></li>'
      '<li><a class="rtt-xl__card" href="/christmas-events-for-kids"><span class="rtt-xl__tag">Holiday</span><span class="rtt-xl__t">Christmas Events for Kids</span><span class="rtt-xl__d">Santa story times, breakfasts with Santa and tree lightings in all 50 states.</span><span class="rtt-xl__go" aria-hidden="true">Explore &rarr;</span></a></li>'
      '<li><a class="rtt-xl__card" href="/halloween-train-rides"><span class="rtt-xl__tag">October</span><span class="rtt-xl__t">Halloween Train Rides</span><span class="rtt-xl__d">Pumpkin trains and not-too-spooky rides for little ones, by state.</span><span class="rtt-xl__go" aria-hidden="true">Explore &rarr;</span></a></li>'
      '<li><a class="rtt-xl__card" href="/thanksgiving-train-rides"><span class="rtt-xl__tag">November</span><span class="rtt-xl__t">Thanksgiving Train Rides</span><span class="rtt-xl__d">Holiday weekend train trips the whole family can share.</span><span class="rtt-xl__go" aria-hidden="true">Explore &rarr;</span></a></li>'
      '<li><a class="rtt-xl__card" href="/amtrak-routes-with-kids"><span class="rtt-xl__tag">Amtrak</span><span class="rtt-xl__t">Amtrak With Kids</span><span class="rtt-xl__d">Which Amtrak routes work best with babies, toddlers and big kids.</span><span class="rtt-xl__go" aria-hidden="true">Explore &rarr;</span></a></li>'
      '<li><a class="rtt-xl__card" href="/train-trips-with-kids"><span class="rtt-xl__tag">Plan a trip</span><span class="rtt-xl__t">Train Trips With Kids</span><span class="rtt-xl__d">Every Amtrak route, stop by stop, planned for families.</span><span class="rtt-xl__go" aria-hidden="true">Explore &rarr;</span></a></li>'
      '</ul></section>')
assert s.count('class="rtt-xl"') == 0
rep('__card:hover{transform:none}}\n</style>\n\n<!-- /rtt-crosslinks -->', '__card:hover{transform:none}}\n</style>\n' + XL + '\n<!-- /rtt-crosslinks -->')

# 12. Breadcrumb contrast (playbook 9c) and 24px link buttons ----------------------------------------------------------
rep('<nav class="rtt-mp-crumb"', '<style>.rtt-post.rtt-post .rtt-mp-crumb li[aria-current="page"]{color:#5f554f!important}.rtt-post.rtt-post.amx-page button.amx-link{min-height:24px}</style><nav class="rtt-mp-crumb"')

# checks ----------------------------------------------------------------------------------------------------------------
for m in re.finditer(r'<script type="application/ld\+json"[^>]*>([\s\S]*?)</script>', s):
    json.loads(m.group(1))
assert 'December 8' not in s, 'a December 8 date is left'
assert 'Rally_Takes_The_Train_Page' not in s, 'Rally book art is left'
for u in re.findall(r'https://fareharbor\.com/[^"\s<]*', s):
    assert 'asn-ref=rallytakesthetrain-usd' in u and re.search(r'[?&;]ref=rallytakesthetrain-usd', u) and '/items/' in u, u

def vis(x):
    x = re.sub(r'<(script|style)\b[\s\S]*?</\1>', ' ', x)
    return re.sub(r'<[^>]+>', ' ', x)
for bad in ['—', '–', ' - ', '!', 'magical', 'Magical', 'magic', 'unforgettable', 'nestled', 'boasts', 'in the heart of', 'When we visited']:
    assert vis(s).count(bad) <= vis(src).count(bad) and (bad != 'When we visited' or bad not in vis(s)), bad
open(os.path.join(here, slug + '.html'), 'w').write(s)
print('prev', hashlib.sha256(src.encode()).hexdigest()[:16], len(src), 'new', hashlib.sha256(s.encode()).hexdigest()[:16], len(s))
